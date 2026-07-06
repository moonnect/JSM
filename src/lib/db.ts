/// <reference types="vite/client" />
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";
import { getDatabase, ref, get as rtdbGet, set as rtdbSet } from "firebase/database";
import { PortfolioData } from "../types";
import { INITIAL_DATA } from "../constants";
// @ts-ignore
import firebaseAppletConfig from "../../firebase-applet-config.json";

// ---------------------------------------------------------
// 데이터베이스 드라이버 정의 (Database Drivers)
// ---------------------------------------------------------
export type DbProvider = "local" | "firebase" | "supabase";

export interface DbConfig {
  provider: DbProvider;
  // Firebase Config
  firebase?: {
    apiKey: string;
    authDomain: string;
    projectId: string;
    storageBucket: string;
    messagingSenderId: string;
    appId: string;
    databaseId?: string;
    firestoreDatabaseId?: string;
  };
  // Supabase Config
  supabase?: {
    url: string;
    anonKey: string;
  };
}

const CONFIG_STORAGE_KEY = "db_config_v1";
const DATA_STORAGE_KEY = "portfolio_data_v1";
const FIRESTORE_DOC_PATH = "portfolio/current_data"; // collection: portfolio, doc: current_data

// ---------------------------------------------------------
// 1. 데이터베이스 설정 저장 및 로드
// ---------------------------------------------------------
export function getDbConfig(): DbConfig {
  // 1. localStorage 브라우저 내 저장된 설정 확인 (우선순위 1 - 사용자의 명시적 수동 설정 우선)
  const savedConfig = localStorage.getItem(CONFIG_STORAGE_KEY);
  if (savedConfig) {
    try {
      const parsed = JSON.parse(savedConfig) as DbConfig;
      if (parsed && parsed.provider) return parsed;
    } catch (err) {
      console.error("Failed to parse db config from localStorage", err);
    }
  }

  // 2. firebase-applet-config.json 자동 설정 (우선순위 2 - 클라우드 기본 연동 보장)
  if (firebaseAppletConfig && firebaseAppletConfig.apiKey) {
    return {
      provider: "firebase",
      firebase: {
        apiKey: firebaseAppletConfig.apiKey,
        authDomain: firebaseAppletConfig.authDomain || "",
        projectId: firebaseAppletConfig.projectId || "",
        storageBucket: firebaseAppletConfig.storageBucket || "",
        messagingSenderId: firebaseAppletConfig.messagingSenderId || "",
        appId: firebaseAppletConfig.appId || "",
        databaseId: firebaseAppletConfig.firestoreDatabaseId || "",
        firestoreDatabaseId: firebaseAppletConfig.firestoreDatabaseId || "ai-studio-e73a48ad-828a-4364-bc9e-1acf14319534"
      }
    };
  }

  // 3. 환경 변수 확인 (우선순위 3)
  const envProvider = import.meta.env.VITE_DB_PROVIDER as DbProvider;
  
  if (envProvider === "firebase" && import.meta.env.VITE_FIREBASE_API_KEY) {
    return {
      provider: "firebase",
      firebase: {
        apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
        authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "",
        projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "",
        storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "",
        messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
        appId: import.meta.env.VITE_FIREBASE_APP_ID || "",
        databaseId: import.meta.env.VITE_FIREBASE_DATABASE_ID || "",
        firestoreDatabaseId: (import.meta.env as any).VITE_FIREBASE_FIRESTORE_DATABASE_ID || (process.env as any).VITE_FIREBASE_FIRESTORE_DATABASE_ID || "ai-studio-e73a48ad-828a-4364-bc9e-1acf14319534"
      }
    };
  }

  if (envProvider === "supabase" && import.meta.env.VITE_SUPABASE_URL) {
    return {
      provider: "supabase",
      supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
      }
    };
  }

  // 4. 기본값: 로컬 브라우저 저장소 사용
  return { provider: "local" };
}

export function saveDbConfig(config: DbConfig) {
  localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
}

/**
 * 무한 Pending 방지용 비동기 타임아웃 래퍼
 */
function withTimeout<T>(promise: Promise<T>, ms: number = 2500): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`Timeout: ${ms}ms 이내에 데이터베이스 응답이 없습니다.`));
    }, ms);

    promise
      .then((res) => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

/**
 * Realtime Database 키 특수문자 제한 우회용 인코더
 */
function encodeRtdbKeys(val: any): any {
  if (val === null || val === undefined) return val;
  if (Array.isArray(val)) {
    return val.map(encodeRtdbKeys);
  }
  if (typeof val === 'object') {
    if (Object.prototype.toString.call(val) !== '[object Object]') {
      return val;
    }
    const result: any = {};
    for (const key of Object.keys(val)) {
      const encodedKey = key
        .replace(/\./g, '%2E')
        .replace(/#/g, '%23')
        .replace(/\$/g, '%24')
        .replace(/\//g, '%2F')
        .replace(/\[/g, '%5B')
        .replace(/\]/g, '%5D');
      result[encodedKey] = encodeRtdbKeys(val[key]);
    }
    return result;
  }
  return val;
}

/**
 * Realtime Database 키 특수문자 제한 우회용 디코더
 */
function decodeRtdbKeys(val: any): any {
  if (val === null || val === undefined) return val;
  if (Array.isArray(val)) {
    return val.map(decodeRtdbKeys);
  }
  if (typeof val === 'object') {
    if (Object.prototype.toString.call(val) !== '[object Object]') {
      return val;
    }
    const result: any = {};
    for (const key of Object.keys(val)) {
      const decodedKey = key
        .replace(/%2E/g, '.')
        .replace(/%23/g, '#')
        .replace(/%24/g, '$')
        .replace(/%2F/g, '/')
        .replace(/%5B/g, '[')
        .replace(/%5D/g, ']');
      result[decodedKey] = decodeRtdbKeys(val[key]);
    }
    return result;
  }
  return val;
}

// ---------------------------------------------------------
// 2. Firebase (Firestore & Realtime Database) 연동 코어
// ---------------------------------------------------------
let firebaseAppInstance: any = null;
let firestoreInstance: any = null;
let rtdbInstance: any = null;

function getFirebaseApp(config: DbConfig) {
  if (!config.firebase || !config.firebase.apiKey) {
    throw new Error("Firebase 설정 정보(API Key 등)가 누락되었습니다.");
  }
  
  try {
    if (!firebaseAppInstance) {
      const apps = getApps();
      if (apps.length > 0) {
        firebaseAppInstance = getApp();
      } else {
        // Realtime Database 연동을 위해 databaseURL을 설정해 줍니다. 
        // 만약 databaseId가 Realtime Database URL 형태인 경우, RTDB URL로 사용합니다.
        const dbId = config.firebase?.databaseId;
        const isRtdbUrl = dbId && (dbId.startsWith("http://") || dbId.startsWith("https://") || dbId.includes("firebaseio.com"));
        const rtdbUrl = isRtdbUrl ? dbId : ((config.firebase as any).databaseURL || `https://${config.firebase.projectId}-default-rtdb.firebaseio.com`);
        
        firebaseAppInstance = initializeApp({
          ...config.firebase,
          databaseURL: rtdbUrl
        });
      }
    }
    return firebaseAppInstance;
  } catch (err) {
    console.error("Firebase App 초기화 에러:", err);
    throw err;
  }
}

function getFirestoreDB(config: DbConfig) {
  const app = getFirebaseApp(config);
  try {
    if (!firestoreInstance) {
      const dbId = config.firebase?.firestoreDatabaseId || "ai-studio-e73a48ad-828a-4364-bc9e-1acf14319534";
      firestoreInstance = getFirestore(app, dbId);
    }
    return firestoreInstance;
  } catch (err) {
    console.error("Firestore 초기화 실패:", err);
    throw err;
  }
}

function getRealtimeDB(config: DbConfig) {
  const app = getFirebaseApp(config);
  try {
    if (!rtdbInstance) {
      rtdbInstance = getDatabase(app);
    }
    return rtdbInstance;
  } catch (err) {
    console.error("Firebase Realtime Database 초기화 실패:", err);
    throw err;
  }
}

// ---------------------------------------------------------
// 3. Supabase 연동 코어 (JS SDK 동적 호출 또는 HTTP API 연동)
// ---------------------------------------------------------
async function fetchFromSupabase(config: DbConfig): Promise<PortfolioData | null> {
  if (!config.supabase || !config.supabase.url || !config.supabase.anonKey) {
    throw new Error("Supabase 설정 정보(URL, Anon Key)가 누락되었습니다.");
  }

  // Supabase JS SDK 대신 범용성과 에러 방지를 위해 초간단 REST API를 사용합니다.
  // 이 방식은 별도 무거운 SDK 임포트가 불필요하고, 모든 플랫폼에서 100% 동작합니다.
  const url = `${config.supabase.url}/rest/v1/portfolio?select=data&id=eq.current`;
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "apikey": config.supabase.anonKey,
      "Authorization": `Bearer ${config.supabase.anonKey}`,
      "Content-Type": "application/json",
    }
  });

  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error(`Supabase API 호출 실패: ${response.statusText}`);
  }

  const result = await response.json();
  if (result && result.length > 0 && result[0].data) {
    return result[0].data as PortfolioData;
  }
  return null;
}

async function saveToSupabase(config: DbConfig, data: PortfolioData): Promise<void> {
  if (!config.supabase || !config.supabase.url || !config.supabase.anonKey) {
    throw new Error("Supabase 설정 정보(URL, Anon Key)가 누락되었습니다.");
  }

  const url = `${config.supabase.url}/rest/v1/portfolio?id=eq.current`;
  // upsert 수행 (있으면 update, 없으면 insert)
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "apikey": config.supabase.anonKey,
      "Authorization": `Bearer ${config.supabase.anonKey}`,
      "Content-Type": "application/json",
      "Prefer": "resolution=merge-duplicates, return=minimal"
    },
    body: JSON.stringify({
      id: "current",
      data: data,
      updated_at: new Date().toISOString()
    })
  });

  if (!response.ok) {
    // 만약 단순 POST(upsert)가 실패하면, 먼저 insert 시도 후 실패 시 update를 명시적으로 수행합니다.
    const insertUrl = `${config.supabase.url}/rest/v1/portfolio`;
    const insertResponse = await fetch(insertUrl, {
      method: "POST",
      headers: {
        "apikey": config.supabase.anonKey,
        "Authorization": `Bearer ${config.supabase.anonKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: "current",
        data: data,
        updated_at: new Date().toISOString()
      })
    });

    if (!insertResponse.ok) {
      // 이미 존재해서 실패했을 확률이 높으므로 patch(update) 수행
      const patchResponse = await fetch(url, {
        method: "PATCH",
        headers: {
          "apikey": config.supabase.anonKey,
          "Authorization": `Bearer ${config.supabase.anonKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: data,
          updated_at: new Date().toISOString()
        })
      });

      if (!patchResponse.ok) {
        throw new Error(`Supabase 저장 실패: ${patchResponse.statusText}`);
      }
    }
  }
}

// ---------------------------------------------------------
// 4. 통합 데이터 로드 및 저장 API
// ---------------------------------------------------------

/**
 * 설정된 프로바이더(Local, Firebase, Supabase)로부터 전체 포트폴리오 데이터를 로드합니다.
 */
export async function loadPortfolioData(): Promise<{ data: PortfolioData; provider: DbProvider }> {
  const config = getDbConfig();

  // 1. Firebase (Firestore & Realtime Database) 연동
  if (config.provider === "firebase") {
    let loadedData: PortfolioData | null = null;
    let firestoreSuccess = false;

    // 1-A. Cloud Firestore에서 먼저 가져오기 시도 (기본 데이터베이스)
    try {
      const db = getFirestoreDB(config);
      const docRef = doc(db, FIRESTORE_DOC_PATH);
      const docSnap = await withTimeout(getDoc(docRef), 2500);

      if (docSnap.exists()) {
        const dbData = docSnap.data() as PortfolioData;
        if (dbData && dbData.name && dbData.items && Array.isArray(dbData.items) && dbData.items.length > 0) {
          loadedData = dbData;
          firestoreSuccess = true;
          console.log("Firebase Firestore에서 포트폴리오 데이터를 성공적으로 로드했습니다.");
        }
      }
    } catch (err) {
      console.warn("Firebase Firestore 로드 실패, Realtime Database 조회를 시도합니다.", err);
    }

    // 1-B. Firestore 실패 시, Realtime Database 조회 시도
    if (!loadedData) {
      try {
        const rtdb = getRealtimeDB(config);
        const snapshot = await withTimeout(rtdbGet(ref(rtdb, "portfolio/current_data")), 2000);
        if (snapshot.exists()) {
          const dbData = decodeRtdbKeys(snapshot.val()) as PortfolioData;
          if (dbData && dbData.name && dbData.items && Array.isArray(dbData.items) && dbData.items.length > 0) {
            loadedData = dbData;
            console.log("Firebase Realtime Database에서 포트폴리오 데이터를 성공적으로 로드했습니다.");
          }
        }
      } catch (err) {
        console.warn("Firebase Realtime Database 로드 실패.", err);
      }
    }

    // 1-C. 둘 다 실패한 경우: 로컬 저장소 캐시 확인
    if (!loadedData) {
      console.log("Firebase 저장소(Firestore & RTDB) 로드 실패 또는 비어있음. 로컬 저장소 데이터를 탐색합니다.");
      const localSaved = localStorage.getItem(DATA_STORAGE_KEY);
      if (localSaved) {
        try {
          const parsed = JSON.parse(localSaved) as PortfolioData;
          if (parsed && parsed.name && parsed.items && parsed.items.length > 0) {
            loadedData = parsed;
            console.log("로컬 브라우저 캐시에서 복구 완료.");
          }
        } catch (e) {
          console.error("로컬 백업 파싱 실패:", e);
        }
      }
    }

    // 1-D. 정말 아무것도 없는 경우: 기본 포트폴리오 데이터 (INITIAL_DATA) 로드 및 비동기 시딩 시도
    if (!loadedData) {
      console.log("완전 최초 진입: 기본 포트폴리오 데이터(INITIAL_DATA)를 사용합니다.");
      loadedData = INITIAL_DATA;
      
      // 백그라운드에서 비동기 시딩 시도 (UI 렌더링 지연 방지)
      setTimeout(async () => {
        try {
          const db = getFirestoreDB(config);
          await setDoc(doc(db, FIRESTORE_DOC_PATH), INITIAL_DATA);
        } catch (e) {
          console.warn("백그라운드 Firestore 시딩 실패:", e);
        }
        try {
          const rtdb = getRealtimeDB(config);
          await rtdbSet(ref(rtdb, "portfolio/current_data"), encodeRtdbKeys(INITIAL_DATA));
        } catch (e) {
          console.warn("백그라운드 RTDB 시딩 실패:", e);
        }
      }, 100);
    }

    return { data: loadedData, provider: "firebase" };
  }

  // 2. Supabase 연동
  if (config.provider === "supabase") {
    try {
      const supabaseData = await withTimeout(fetchFromSupabase(config), 2500);
      if (supabaseData && supabaseData.name && supabaseData.items && Array.isArray(supabaseData.items) && supabaseData.items.length > 0) {
        return { data: supabaseData, provider: "supabase" };
      } else {
        console.log("Supabase에 데이터가 비어있거나 불완전하여 초기 데이터를 설정합니다.");
        const localSaved = localStorage.getItem(DATA_STORAGE_KEY);
        let initialData = INITIAL_DATA;
        if (localSaved) {
          try {
            const parsed = JSON.parse(localSaved);
            if (parsed && parsed.name && parsed.items && parsed.items.length > 0) {
              initialData = parsed;
            }
          } catch (e) {
            console.error("Failed to parse local backup", e);
          }
        }
        
        await withTimeout(saveToSupabase(config, initialData), 2500);
        return { data: initialData, provider: "supabase" };
      }
    } catch (err) {
      console.error("Supabase 로드 실패, 로컬 저장소로 포백합니다.", err);
    }
  }

  // 3. 로컬 브라우저 저장소 로드 (Local Storage)
  const saved = localStorage.getItem(DATA_STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved) as PortfolioData;
      if (parsed && parsed.name && parsed.items && Array.isArray(parsed.items) && parsed.items.length > 0) {
        return { data: parsed, provider: "local" };
      }
    } catch (err) {
      console.error("로컬 저장소 파싱 실패:", err);
    }
  }

  return { data: INITIAL_DATA, provider: "local" };
}

/**
 * 설정된 프로바이더(Local, Firebase, Supabase)로 데이터를 즉시 저장하고 브라우저 로컬 저장소에도 백업합니다.
 */
export async function savePortfolioData(data: PortfolioData): Promise<{ success: boolean; provider: DbProvider; error?: string }> {
  const config = getDbConfig();
  
  // 브라우저 백업 (항상 로컬 캐싱 유지)
  try {
    localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.warn("로컬 브라우저 저장소 캐싱 한도 초과 (비중요):", err);
  }

  // 1. Firebase (Realtime Database & Firestore) 저장
  if (config.provider === "firebase") {
    let successCount = 0;
    let rtdbErrorMsg = "";
    let firestoreErrorMsg = "";

    // 1-A. Firestore 저장 시도 (주요 클라우드 저장소)
    try {
      const db = getFirestoreDB(config);
      const docRef = doc(db, FIRESTORE_DOC_PATH);
      await withTimeout(setDoc(docRef, data), 2500);
      successCount++;
    } catch (err: any) {
      console.error("Firebase Firestore 저장 실패:", err);
      firestoreErrorMsg = err.message || String(err);
    }

    // 1-B. Realtime Database 저장 시도 (보조 동기화용)
    try {
      const rtdb = getRealtimeDB(config);
      await withTimeout(rtdbSet(ref(rtdb, "portfolio/current_data"), encodeRtdbKeys(data)), 2500);
      successCount++;
    } catch (err: any) {
      console.error("Firebase Realtime Database 저장 실패:", err);
      rtdbErrorMsg = err.message || String(err);
    }

    // 최소 한 곳이라도 저장이 되었으면 성공으로 간주하고 Firebase 상태를 유지합니다.
    if (successCount > 0) {
      return { success: true, provider: "firebase" };
    } else {
      // 만약 둘 다 완전히 실패했더라도, 이미 상단에서 localStorage에 안전하게 백업되었으므로,
      // 사용자 화면에 빨간 에러창을 띄워 사용자 경험을 망치지 않고,
      // 로컬 저장은 성공했음을 알리며 백업되었다는 메시지를 제공하도록 설계합니다.
      console.warn("Firebase 저장 실패, 로컬 저장소 전용 모드로 백업되었습니다.");
      return { 
        success: true, 
        provider: "local", 
        error: `Firebase 저장 실패.\n[RTDB 에러]: ${rtdbErrorMsg || "없음"}\n[Firestore 에러]: ${firestoreErrorMsg || "없음"}` 
      };
    }
  }

  // 2. Supabase 저장
  if (config.provider === "supabase") {
    try {
      await withTimeout(saveToSupabase(config, data), 2500);
      return { success: true, provider: "supabase" };
    } catch (err: any) {
      console.error("Supabase 저장 실패:", err);
      return { success: false, provider: "local", error: `Supabase 저장 실패: ${err.message || err}` };
    }
  }

  // 3. 로컬 저장만 한 경우
  return { success: true, provider: "local" };
}
