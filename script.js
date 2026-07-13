const INITIAL_DATA = {
  name: "전승문",
  role: "JEON SEUNG MOON",
  heroImage: "https://i.ibb.co/GjJy90q/image.png",
  aboutHeadline: "프레임이 완성되어 가는 과정을 즐기는 사람",
  about: "다양한 브랜드 및 콘텐츠 촬영 경험을 바탕으로 사고유연한 행동력으로 안정적인 촬영 및 편집과 빠른 현장 대응을 통해 팀의 제작 완성도를 높이는 육각형의 일원으로 성장하는 것이 목표입니다. 다양한 브랜드 및 콘텐츠 촬영 경험을 바탕으로 사고유연한 행동으로 업무를 수행해왔습니다.\n\n영상 업무를 위해 필요한 능력이라면 끊임없는 관찰과 배움으로 성장을 욕심내는 전승문입니다.",
  goal: "다양한 환경에서도 안정적인 촬영 및 편집과 빠른 현장 대응을 통해 팀의 제작 완성도를 높이는 육각형의 일원으로 성장하는 것이 목표입니다.",
  contact: {
    email: "hollegate@naver.com",
    phone: "010-6550-8891"
  },
  items: [
    // SONY a7c2
    { id: "sony1", title: "Sony | Alpha Universe (Korea)_part.1", description: "📷원핸드 컴팩트 풀프레임 A7C2", videoUrl: "https://www.youtube.com/embed/7IvbdR4uoXY", category: "SONY", order: 0, role: "촬영 현장 진행 총괄 보조 및 B캠 촬영 담당", group: "Sony | Alpha Universe (Korea)_part.1" },
    { id: "sony2", title: "Sony | Alpha Universe (Korea)_part.1", description: "📷원핸드 컴팩트 풀프레임 A7C2 ｜7 Stop", videoUrl: "https://www.youtube.com/embed/nHrcGvIHjhE", category: "SONY", order: 1, role: "촬영 현장 진행 총괄 보조 및 B캠 촬영 담당", group: "Sony | Alpha Universe (Korea)_part.1" },
    { id: "sony3", title: "Sony | Alpha Universe (Korea)_part.1", description: "📷원핸드 컴팩트 풀프레임 A7C2｜SoftSkin", videoUrl: "https://youtu.be/GvDS4AaBgaQ", category: "SONY", order: 2, role: "촬영 현장 진행 총괄 보조 및 B캠 촬영 담당", group: "Sony | Alpha Universe (Korea)_part.1" },
    { id: "sony4", title: "Sony | Alpha Universe (Korea)_part.1", description: "📷원핸드 컴팩트 풀프레임 A7C2｜AI AF", videoUrl: "https://youtu.be/WVHBYRN-j7A", category: "SONY", order: 3, role: "촬영 현장 진행 총괄 보조 및 B캠 촬영 담당", group: "Sony | Alpha Universe (Korea)_part.1" },
    { id: "sony5", title: "Sony | Alpha Universe (Korea)_part.1", description: "📷원핸드 컴팩트 풀프레임 A7C2｜Creative Look", videoUrl: "https://www.youtube.com/embed/FN6aFVg3gnQ", category: "SONY", order: 4, role: "촬영 현장 진행 총괄 보조 및 B캠 촬영 담당", group: "Sony | Alpha Universe (Korea)_part.1" },
    { id: "sony6", title: "Sony | Alpha Universe (Korea)_part.2", description: "📷원핸드 컴팩트 풀프레임 A7C2｜AI로 누구나 쉽게, 완벽한 AF 📸", videoUrl: "https://www.youtube.com/embed/cA3pO5jSfYo", category: "SONY", order: 5, role: "촬영 현장 진행 총괄 보조 및 B캠 촬영 담당", group: "Sony | Alpha Universe (Korea)_part.2" },
    { id: "sony7", title: "Sony | Alpha Universe (Korea)_part.2", description: "📷원핸드 컴팩트 풀프레임 A7C2｜화질은 선명하게, 피부는 부드럽게 📸", videoUrl: "https://www.youtube.com/embed/gelPrjDKRPE", category: "SONY", order: 6, role: "촬영 현장 진행 총괄 보조 및 B캠 촬영 담당", group: "Sony | Alpha Universe (Korea)_part.2" },
    { id: "sony8", title: "Sony | Alpha Universe (Korea)_part.2", description: "📷원핸드 컴팩트 풀프레임 A7C2｜누구나 쉽게 감성 사진과 영상을 📸", videoUrl: "https://www.youtube.com/embed/AzGvhs8xGoc", category: "SONY", order: 7, role: "촬영 현장 진행 총괄 보조 및 B캠 촬영 담당", group: "Sony | Alpha Universe (Korea)_part.2" },
    { id: "sony9", title: "Sony | Alpha Universe (Korea)_part.2", description: "📷원핸드 컴팩트 풀프레임 A7C2｜초심자도 흔들리지 않는 사진과 영상 📸", videoUrl: "https://www.youtube.com/embed/qDaxTS9H6j4", category: "SONY", order: 8, role: "촬영 현장 진행 총괄 보조 및 B캠 촬영 담당", group: "Sony | Alpha Universe (Korea)_part.2" },
    { id: "sony10", title: "Sony | Alpha Universe (Korea)_part.2", description: "📷원핸드 컴팩트 풀프레임 A7C2｜동화 같은 겨울 여행 Shot on A7C2 📸", videoUrl: "https://www.youtube.com/embed/FG-ObNEz9hs", category: "SONY", order: 9, role: "촬영 현장 진행 총괄 보조 및 B캠 촬영 담당", group: "Sony | Alpha Universe (Korea)_part.2" },

    // BRAND AD / Instagram
    { id: "flovit1", title: "Flovit 플로빗", description: "플로빗(Flovit) 멀티비타민 이뮨샷 바이럴 필름 with 성해은 🩵", videoUrl: "https://www.youtube.com/embed/c5ljpzFU2v4", category: "BRAND AD", order: 10, role: "조명팀 1st | 조명 세팅 및 현장 운영 보조", group: "Flovit" },
    { id: "flovit2", title: "Flovit 메이킹", description: "[성해은×플로빗(Flovit) 메이킹 필름 대공개 🩵]", videoUrl: "https://www.youtube.com/embed/lhaSxP41SkM", category: "BRAND AD", order: 11, role: "조명팀 1st | 조명 세팅 및 현장 운영 보조", group: "Flovit" },

    // BRAND PHOTO
    { 
      id: "saynid1", 
      title: "SAYNID", 
      description: "SAYNID 브랜드 홍보 사진 촬영", 
      videoUrl: "", 
      category: "BRAND PHOTO", 
      order: 12, 
      thumbnailUrl: "https://i.ibb.co/hJHK8KSw/SAYNID-Ci-1-1.png",
      role: "현장 운영 및 촬영 진행 보조",
      images: [
        "https://i.ibb.co/tPzsNsGj/13.jpg",
        "https://i.ibb.co/BmNnWN8/12.jpg",
        "https://i.ibb.co/0VCXhM1c/11.jpg",
        "https://i.ibb.co/7NjQ3cg0/10.jpg",
        "https://i.ibb.co/yFb3Sd8w/9.jpg",
        "https://i.ibb.co/TJ9K0q1/8.jpg",
        "https://i.ibb.co/ppMgSKc/7.jpg",
        "https://i.ibb.co/S4j8CkN9/6.jpg",
        "https://i.ibb.co/qMmWqWK4/5.jpg",
        "https://i.ibb.co/zVJ9bF73/4.jpg",
        "https://i.ibb.co/QjFtQxF6/3.jpg",
        "https://i.ibb.co/RT8ptDq9/2.jpg",
        "https://i.ibb.co/84DpmPhJ/1.jpg"
      ]
    },
    { 
      id: "cosegg1", 
      title: "COSEGG", 
      description: "COSEGG 오피셜 브랜드 룩북 촬영", 
      videoUrl: "", 
      category: "BRAND PHOTO", 
      order: 13, 
      thumbnailUrl: "https://i.ibb.co/7xwnD979/cosegg-Ci-1-1.png",
      role: "현장 운영 및 촬영 진행 보조",
      images: [
        "https://i.ibb.co/DgzQQ6tV/3.jpg",
        "https://i.ibb.co/TDDcSNYb/4.jpg",
        "https://i.ibb.co/m5zs240N/2.jpg",
        "https://i.ibb.co/8wP1mjd/1.jpg"
      ]
    },
    { 
      id: "nonandnon1", 
      title: "NONANDNON", 
      description: "NONANDNON 브랜드 오피셜 촬영", 
      videoUrl: "", 
      category: "BRAND PHOTO", 
      order: 14, 
      thumbnailUrl: "https://i.ibb.co/hJL3RKDn/NONANDNON-Ci-1-1.png",
      role: "현장 운영 및 촬영 진행 보조",
      images: [
        "https://i.ibb.co/tTcfrPQc/1.jpg",
        "https://i.ibb.co/LDQW4CFz/2.jpg",
        "https://i.ibb.co/JW52MMT2/3.jpg",
        "https://i.ibb.co/3yNChcfQ/4.jpg",
        "https://i.ibb.co/v6dK3KWy/5.jpg",
        "https://i.ibb.co/DPLLjhf6/6.jpg",
        "https://i.ibb.co/0j3WDkBk/7.jpg",
        "https://i.ibb.co/DPTHFwGr/8.jpg",
        "https://i.ibb.co/rR2qYcnX/9.jpg",
        "https://i.ibb.co/7x5NVtYC/10.jpg",
        "https://i.ibb.co/C3GRC10J/11.jpg",
        "https://i.ibb.co/FkyrqXh9/12.jpg",
        "https://i.ibb.co/4RX9YSyr/13.jpg"
      ]
    },
    { 
      id: "utre1", 
      title: "Utre", 
      description: "Utre 가방 및 패션 매거진 홍보 촬영", 
      videoUrl: "", 
      category: "BRAND PHOTO", 
      order: 15, 
      thumbnailUrl: "https://i.ibb.co/MkBdypPk/6.jpg",
      role: "현장 운영 및 촬영 진행 보조",
      images: [
        "https://i.ibb.co/Q3NGfchh/15.jpg",
        "https://i.ibb.co/xtMP2Zm4/14.jpg",
        "https://i.ibb.co/DPY9xDMx/13.jpg",
        "https://i.ibb.co/C494gqP/12.jpg",
        "https://i.ibb.co/r2PXX8YX/11.jpg",
        "https://i.ibb.co/39SpqV6z/10.jpg",
        "https://i.ibb.co/rKnf8Wc5/9.jpg",
        "https://i.ibb.co/6RTdgsKC/8.jpg",
        "https://i.ibb.co/qM0dP7dD/7.jpg",
        "https://i.ibb.co/60c8fdMG/1.jpg",
        "https://i.ibb.co/JwsQBTj7/5.jpg",
        "https://i.ibb.co/1GTY9jvB/4.jpg",
        "https://i.ibb.co/8hQv2rP/3.jpg",
        "https://i.ibb.co/Wht2Zx1/2.jpg"
      ]
    },

    // CONTENTS
    { id: "faker1", title: "하이커 그라운드", description: "페이커 팔로우캠 비하인드", videoUrl: "https://www.youtube.com/embed/tMXbaOpHX8E", category: "CONTENTS", order: 16, role: "페이커 전담 팔로우B캠 촬영" },
    { id: "dive1", title: "DIVE STUDIO [ph-1]", description: "Who’s the REAL pH-1 FAN? | FAN or FAKER", videoUrl: "https://www.youtube.com/embed/ufaYErdFEAc", category: "CONTENTS", order: 17, role: "스튜디오 멀티캠 촬영 및 조명 보조 역할" },
    { id: "dive2", title: "DIVE STUDIO [ph-1]", description: "pH-1 VS. 5 Kids (ENG SUB)", videoUrl: "https://www.youtube.com/embed/5s71fqQd3cs", category: "CONTENTS", order: 18, role: "스튜디오 멀티캠 촬영 및 조명 보조 역할" },
    { id: "racer1", title: "폐차레이서 S2", description: "아반떼N에 1억 쓴 여자ㅣ3화", videoUrl: "https://www.youtube.com/embed/bSQ2cj3v9LE", category: "CONTENTS", order: 19, role: "현장 멀티캠 오퍼레이터 및 팔로우캠 촬영" },
    { id: "racer2", title: "폐차레이서 S2", description: "내가 망할수록 재밌지?ㅣ4화", videoUrl: "https://www.youtube.com/embed/_LD1WaS9q90", category: "CONTENTS", order: 20, role: "현장 멀티캠 오퍼레이터 및 팔로우캠 촬영" },
    { id: "racer3", title: "폐차레이서 S2", description: "결승 앞두고 흥분해버린 아반떼 N 반파레이서", videoUrl: "https://www.youtube.com/embed/OWFUIeKc2Qc", category: "CONTENTS", order: 21, role: "현장 멀티캠 오퍼레이터 및 팔로우캠 촬영" },

    // PUBLIC
    { id: "jn1", title: "전남개발공사", description: "전남형 만원주택 홍보 영상", videoUrl: "https://www.youtube.com/embed/1PECJQea3os", category: "PUBLIC", order: 22, role: "메인 촬영 및 편집" },
    { id: "jn2", title: "전남개발공사", description: "전남에 숨겨진 보물을 찾아서", videoUrl: "https://www.youtube.com/embed/yuwbtGRnVyU", category: "PUBLIC", order: 23, role: "메인 촬영 및 편집" },
    { id: "jn3", title: "전남 Vlog", description: "Vlog#1. 오늘도 출근합니다!", videoUrl: "https://www.youtube.com/embed/66Uj-IQx-ZY", category: "PUBLIC", order: 24, role: "편집 기획" },
    { id: "jn4", title: "전남개발공사", description: "신입사원의 안전감사실 생활 A to Z", videoUrl: "https://www.youtube.com/embed/j_kYVdWk8pE", category: "PUBLIC", order: 25, role: "편집 기획" },
 
    // MEDICAL / BEAUTY
    { id: "med1", title: "강남 병원 바이럴", description: "[GANGNAM MEDI SCENE 2] EP.2-1 Kris tries K-Oriental Medicine", videoUrl: "https://www.youtube.com/embed/bN-8kONUR6s", category: "MEDICAL", order: 27, role: "팔로우캠 촬영 및 촬영 진행 총괄 보조" },
    { id: "med2", title: "강남 병원 바이럴", description: "[GANGNAM MEDI SCENE 2] EP.3 Head Spa ASMR @LEE MOON WON medical clinic", videoUrl: "https://www.youtube.com/embed/qBumQr9VA5Y", category: "MEDICAL", order: 28, role: "팔로우캠 촬영 및 촬영 진행 총괄 보조" },

    // ART / OTHERS
    { id: "legacy1", title: "Short Film [The Legacy]", description: "영상 모임 활동 프로젝트", videoUrl: "https://www.youtube.com/embed/zS17wYzX4Vs", category: "ART", order: 32, role: "콘텐츠 기획·연출 및 촬영·미술 담당" },
    { id: "legacy2", title: "Behind the Scene - Short Film [The Legacy]", description: "영상 모임 활동 프로젝트", videoUrl: "https://www.youtube.com/embed/C73P0YB0L50", category: "ART", order: 33, role: "콘텐츠 기획·연출 및 촬영·미술 담당" },
    { id: "summer1", title: "Short film - [The Summer]", description: "영상 모임 활동 프로젝트", videoUrl: "", category: "ART", order: 34, role: "공동 촬영 및 연출" },
    { id: "gapyeong1", title: "Short film - [illusion]", description: "로케이션 및 영상 제작 협업", videoUrl: "", category: "ART", order: 36, role: "테크니컬 디렉터" },
    { id: "jeongeup1", title: "정읍 공모전", description: "다시 만나고 싶은 정읍 ⎮ 관광 홍보 ⎮ 장려상", videoUrl: "https://www.youtube.com/embed/d-aWJMqK9RQ", category: "ART", order: 37, role: "드론 촬영 및 메인 촬영" },
    { id: "live1", title: "라이브커머스", description: "현장을 실시간으로 밀착 중계하고 방송 사고 없는 완벽한 원스톱 라이브 송출 솔루션을 총괄 제작했습니다. 멀티캠 구도 설계부터 실시간 크로마키 합성, 고품질 오디오 엔지니어링까지 최고 수준의 현장 기술을 지원합니다.", videoUrl: "", category: "COMMERCE", order: 38, role: "콘텐츠 기획·연출 및 촬영·미술 담당" }
  ],
  experiences: [
    {
      id: "exp1",
      period: "Main Experience",
      title: "활동 이력",
      description: "- 콘텐츠 촬영 및 편집\n- 라이브커머스"
    },
    {
      id: "exp2",
      period: "Technical Skill",
      title: "현장 최적화 촬영 역량",
      description: "시스템 제어 및 현장 운영 관리"
    },
    {
      id: "exp3",
      period: "Camera",
      title: "장비 경험",
      description: "- SONY BURANO\n- SONY FX9\n- SONY FX3\n- SONY A7S3\n- SONY A7C2\n- Ozmo pocket 3"
    },
    {
      id: "exp4",
      period: "Skill",
      title: "보유 기술",
      description: "- Photoshop\n- Illustrator\n- Lightroom\n- Premiere Pro\n- After Effects"
    }
  ],
  btsImages: [
    {
      id: "bts1",
      url: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=2070",
      caption: "On set filming"
    }
  ],
  categoryTitles: {
    'SONY': 'SONY',
    'Flovit': 'Flovit',
    'BRAND PHOTO': 'PHOTO',
    'CONTENTS': 'CONTENTS',
    'PUBLIC': 'PUBLIC',
    'MEDICAL': 'MEDICAL',
    'ART': 'ART',
    'COMMERCE': 'LIVE COMMERCE'
  },
  groupCovers: {
    'Sony | Alpha Universe (Korea)_part.2 a7c2 [제주]': 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=90&w=2000',
    'Sony | Alpha Universe (Korea)_part.2': 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=90&w=2000',
    'Flovit': 'https://images.unsplash.com/photo-1550133730-695473e544be?q=90&w=2000'
  },
  groupTitles: {
    'Sony | Alpha Universe (Korea)_part.2 a7c2 [제주]': 'Sony | Alpha Universe (Korea)_part.2 a7c2 | Alpha Universe [JEJU]',
    'Sony | Alpha Universe (Korea)_part.2': 'Sony | Alpha Universe (Korea)_part.2 a7c2 | Alpha Universe [DAEGWALLYEONG]',
    'Flovit': 'Flovit Series'
  },
  sectionTitles: {
    works: 'Activity History',
    experience: 'Experience Journey',
    contactHeadline: "다음 프레임의 과정을 함께하고 싶습니다."
  },
  contactStyles: {
    badgeText: "Direct Contact",
    badgeFontSize: "text-xs",
    badgeFontWeight: "font-bold",
    badgeFontStyle: "not-italic",
    badgeColor: "text-violet-500",
    badgeTracking: "tracking-[0.3em]",
    badgeAlign: "text-center",
    headlineText: "다음 프레임의 과정을 함께하고 싶습니다.",
    headlineFontSize: "text-5xl md:text-7xl",
    headlineFontWeight: "font-black",
    headlineFontStyle: "not-italic",
    headlineColor: "text-white",
    headlineTracking: "tracking-tighter",
    emailLabelText: "EMAIL",
    emailLabelFontSize: "text-xs",
    emailLabelFontWeight: "font-bold",
    emailLabelFontStyle: "not-italic",
    emailLabelColor: "text-violet-500",
    emailValueFontSize: "text-xl md:text-2xl",
    emailValueFontWeight: "font-bold",
    emailValueFontStyle: "not-italic",
    emailValueColor: "text-white",
    phoneLabelText: "PHONE",
    phoneLabelFontSize: "text-xs",
    phoneLabelFontWeight: "font-bold",
    phoneLabelFontStyle: "not-italic",
    phoneLabelColor: "text-violet-500",
    phoneValueFontSize: "text-xl md:text-2xl",
    phoneValueFontWeight: "font-bold",
    phoneValueFontStyle: "not-italic",
    phoneValueColor: "text-white",
    buttonText: "SEND EMAIL IMMEDIATELY",
    buttonFontSize: "text-sm",
    buttonFontWeight: "font-black",
    buttonFontStyle: "not-italic",
    buttonColor: "bg-violet-600 hover:bg-violet-700",
    mottoText: "다양한 환경에서도 안정적인 촬영 및 편집과 빠른 현장 대응을 통해 팀의 제작 완성도를 높이는 육각형의 일원으로 성장하는 것이 목표입니다.",
    mottoFontSize: "text-base md:text-lg",
    mottoFontWeight: "font-medium",
    mottoFontStyle: "not-italic",
    mottoFontFamily: "font-sans",
    mottoColor: "text-zinc-400",
    mottoTracking: "tracking-normal"
  },
  textStyles: {
    heroTagline: {
      text: "Visual Storyteller",
      fontSize: "text-xs md:text-sm",
      tracking: "tracking-[0.3em]",
      align: "text-left",
      fontWeight: "font-bold",
      fontStyle: "not-italic",
      color: "text-violet-500",
      wordBreak: "break-keep",
      whiteSpace: "whitespace-pre-line"
    },
    heroHeadline: {
      text: "예측 불허한 현장의 \n타임라인을 즐기는 사람",
      fontSize: "text-5xl md:text-8xl",
      tracking: "tracking-tighter",
      align: "text-left",
      fontWeight: "font-bold",
      fontStyle: "not-italic",
      color: "text-white",
      wordBreak: "break-keep",
      whiteSpace: "whitespace-pre-line"
    },
    heroParagraph: {
      text: "유연하고 융통성 있는 태도로 팀의 시너지를 극대화합니다",
      fontSize: "text-lg md:text-2xl",
      tracking: "tracking-normal",
      align: "text-left",
      fontWeight: "font-medium",
      fontStyle: "not-italic",
      color: "text-slate-400",
      wordBreak: "break-keep",
      whiteSpace: "whitespace-pre-line"
    },
    heroBtnWorks: {
      text: "View Works",
      fontSize: "text-sm md:text-base",
      tracking: "tracking-[0.2em]",
      align: "text-center",
      fontWeight: "font-black",
      fontStyle: "not-italic",
      color: "text-white"
    },
    heroBtnMore: {
      text: "Discover More",
      fontSize: "text-sm md:text-base",
      tracking: "tracking-[0.2em]",
      align: "text-center",
      fontWeight: "font-black",
      fontStyle: "not-italic",
      color: "text-white/80"
    },
    aboutName: {
      text: "전승문",
      fontSize: "text-6xl md:text-7xl",
      tracking: "tracking-Normal",
      align: "text-left",
      fontWeight: "font-black",
      fontStyle: "not-italic",
      color: "text-white"
    },
    aboutRole: {
      text: "JEON SEUNG MOON",
      fontSize: "text-sm md:text-base",
      tracking: "tracking-[0.5em]",
      align: "text-left",
      fontWeight: "font-black",
      fontStyle: "not-italic",
      color: "text-violet-500"
    },
    aboutVisionHeader: {
      text: "Vision",
      fontSize: "text-xs",
      tracking: "tracking-[0.3em]",
      align: "text-left",
      fontWeight: "font-black",
      fontStyle: "not-italic",
      color: "text-violet-500"
    },
    aboutHeadline: {
      text: "프레임이 완성되어 가는 과정을 즐기는 사람",
      fontSize: "text-3xl md:text-5xl",
      tracking: "tracking-tighter",
      align: "text-left",
      fontWeight: "font-black",
      fontStyle: "not-italic",
      color: "text-white"
    },
    aboutDescription: {
      text: "다양한 브랜드 및 콘텐츠 촬영 경험을 바탕으로 사고유연한 행동력으로 안정적인 촬영 및 편집과 빠른 현장 대응을 통해 팀의 제작 완성도를 높이는 육각형의 일원으로 성장하는 것이 목표입니다. 다양한 브랜드 및 콘텐츠 촬영 경험을 바탕으로 사고유연한 행동으로 업무를 수행해왔습니다.\n\n영상 업무를 위해 필요한 능력이라면 끊임없는 관찰과 배움으로 성장을 욕심내는 전승문입니다.",
      fontSize: "text-lg md:text-xl",
      tracking: "tracking-normal",
      align: "text-left",
      fontWeight: "font-bold",
      fontStyle: "not-italic",
      color: "text-zinc-400"
    },
    aboutGoalHeader: {
      text: "Core Goal",
      fontSize: "text-xs",
      tracking: "tracking-[0.3em]",
      align: "text-left",
      fontWeight: "font-black",
      fontStyle: "not-italic",
      color: "text-violet-500"
    },
    aboutGoal: {
      text: "다양한 환경에서도 안정적인 촬영 및 편집과 빠른 현장 대응을 통해 팀의 제작 완성도를 높이는 육각형의 일원으로 성장하는 것이 목표입니다.",
      fontSize: "text-xl",
      tracking: "tracking-normal",
      align: "text-left",
      fontWeight: "font-bold",
      fontStyle: "italic",
      color: "text-zinc-300"
    },
    experienceHeader: {
      text: "Experience Journey",
      fontSize: "text-xs",
      tracking: "tracking-[0.3em]",
      align: "text-left",
      fontWeight: "font-black",
      fontStyle: "not-italic",
      color: "text-violet-500"
    },
    worksTagline: {
      text: "Showcase",
      fontSize: "text-xs",
      tracking: "tracking-[0.3em]",
      align: "text-left",
      fontWeight: "font-bold",
      fontStyle: "not-italic",
      color: "text-violet-500"
    },
    worksHeader: {
      text: "Activity History",
      fontSize: "text-4xl md:text-6xl",
      tracking: "tracking-tighter",
      align: "text-left",
      fontWeight: "font-bold",
      fontStyle: "not-italic",
      color: "text-white"
    },
    footerCopyright: {
      text: "© JEON SEUNG MOON",
      fontSize: "text-[10px]",
      tracking: "tracking-[0.6em]",
      align: "text-center",
      fontWeight: "font-medium",
      fontStyle: "not-italic",
      color: "text-slate-700",
      wordBreak: "break-keep",
      whiteSpace: "whitespace-normal"
    },
    footerPortfolioText: {
      text: "PORTFOLIO",
      fontSize: "text-[10px]",
      tracking: "tracking-[0.6em]",
      align: "text-center",
      fontWeight: "font-medium",
      fontStyle: "not-italic",
      color: "text-slate-700",
      wordBreak: "break-keep",
      whiteSpace: "whitespace-normal"
    }
  }
};

// Global Application State
let db = null;
let portfolioData = null;
let isAdmin = false;

// Constant Constants
const ADMIN_PASSWORD = "9865";
const STORAGE_KEY = "portfolio_data_v1";
const FIRESTORE_DOC_PATH = "portfolio/current_data";

// Selectors helper
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// Initialize Firebase if config exists
async function initFirebase() {
  try {
    const res = await fetch('./firebase-applet-config.json');
    if (res.ok) {
      const config = await res.json();
      if (config && config.apiKey) {
        // Load firebase modules dynamically via native imports
        const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js");
        const { initializeFirestore, doc, getDoc, setDoc } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js");
        
        const app = initializeApp({
          apiKey: config.apiKey,
          authDomain: config.authDomain || "",
          projectId: config.projectId || "",
          storageBucket: config.storageBucket || "",
          messagingSenderId: config.messagingSenderId || "",
          appId: config.appId || ""
        });
        
        const dbId = config.firestoreDatabaseId || "ai-studio-e73a48ad-828a-4364-bc9e-1acf14319534";
        db = initializeFirestore(app, {
          experimentalForceLongPolling: true
        }, dbId);
        
        console.log("Firestore successfully linked. DB ID:", dbId);
        updateDbIndicator(true);
        return true;
      }
    }
  } catch (err) {
    console.warn("Firestore connection failed or config not found. Falling back to local mode:", err);
  }
  updateDbIndicator(false);
  return false;
}

// Update DB Indicator on top bar
function updateDbIndicator(connected) {
  const indicator = $('#db-status-indicator');
  const text = $('#db-status-text');
  if (indicator && text) {
    if (connected) {
      indicator.className = "w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse border border-emerald-400";
      text.textContent = "CONNECTED TO CLOUD FIRESTORE";
      text.className = "text-emerald-400 font-extrabold uppercase tracking-widest text-[10px]";
    } else {
      indicator.className = "w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse border border-amber-400";
      text.textContent = "LOCAL OFFLINE ENGINE ACTIVE";
      text.className = "text-amber-400 font-extrabold uppercase tracking-widest text-[10px]";
    }
  }
}

// Compress & Resize uploads to base64
async function compressImage(file, maxDim = 900, quality = 0.65) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        } else {
          resolve(e.target.result);
        }
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// Dynamically downscale base64 image strings to stay under Firestore's 1MB limit
function downscaleBase64Image(base64Str, maxDim, quality) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;
      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      } else {
        resolve(base64Str);
      }
    };
    img.onerror = () => resolve(base64Str);
    img.src = base64Str;
  });
}

async function compressAllBase64Images(maxDim, quality) {
  if (!portfolioData) return;
  
  // Recursive helper to traverse and compress any base64 image strings found anywhere in the object tree
  async function traverseAndCompress(obj) {
    if (!obj || typeof obj !== 'object') return;
    
    for (let key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        const val = obj[key];
        if (typeof val === 'string' && val.startsWith('data:')) {
          obj[key] = await downscaleBase64Image(val, maxDim, quality);
        } else if (typeof val === 'object' && val !== null) {
          await traverseAndCompress(val);
        }
      }
    }
  }
  
  await traverseAndCompress(portfolioData);
}

async function optimizePortfolioSize() {
  let serialized = JSON.stringify(portfolioData);
  const LIMIT = 950000; // 950KB (Firestore limit is 1,048,576 bytes)
  
  if (serialized.length <= LIMIT) {
    return; // Already within limits
  }
  
  console.log(`Current data size (${serialized.length} bytes) exceeds limit (${LIMIT} bytes). Starting automated compression...`);
  
  // Phase 1: Try mild compression (700px, 0.55 quality)
  await compressAllBase64Images(700, 0.55);
  serialized = JSON.stringify(portfolioData);
  if (serialized.length <= LIMIT) {
    console.log(`Mild compression successful: New size is ${serialized.length} bytes`);
    return;
  }
  
  // Phase 2: Try aggressive compression (500px, 0.45 quality)
  console.log(`Data size (${serialized.length} bytes) is still too large. Applying aggressive compression...`);
  await compressAllBase64Images(500, 0.45);
  serialized = JSON.stringify(portfolioData);
  if (serialized.length <= LIMIT) {
    console.log(`Aggressive compression successful: New size is ${serialized.length} bytes`);
    return;
  }
  
  // Phase 3: Try super aggressive compression (400px, 0.35 quality) and prune long image arrays if still too big
  console.log(`Data size (${serialized.length} bytes) is still too large. Applying super aggressive compression and pruning...`);
  await compressAllBase64Images(400, 0.35);
  
  // If still too large, let's limit gallery images to maximum 4 per item to fit under 1MB
  if (JSON.stringify(portfolioData).length > LIMIT) {
    if (portfolioData.items) {
      portfolioData.items.forEach(item => {
        if (item.images && item.images.length > 4) {
          item.images = item.images.slice(0, 4);
        }
      });
    }
  }
  
  console.log(`Final optimized data size: ${JSON.stringify(portfolioData).length} bytes`);
}

// Load Portfolio Data
async function loadPortfolioData() {
  // If static baked-in data is present, use it immediately (Interviewer/Public Mode)
  if (window.PORTFOLIO_EXPORTED_DATA) {
    portfolioData = window.PORTFOLIO_EXPORTED_DATA;
    console.log("Loaded statically baked data payload successfully!");
    sanitizeNewVideo();
    return;
  }

  if (db) {
    try {
      const { doc, getDoc } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js");
      const docRef = doc(db, FIRESTORE_DOC_PATH);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const cloudData = docSnap.data();
        if (cloudData && cloudData.name && cloudData.items) {
          portfolioData = cloudData;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
          console.log("Successfully fetched portfolio data from Cloud Firestore!");
          sanitizeNewVideo();
          return;
        }
      }
    } catch (err) {
      console.warn("Could not retrieve data from Cloud Firestore, trying local cache:", err);
    }
  }

  // Local Storage cache fallback
  const cached = localStorage.getItem(STORAGE_KEY);
  if (cached) {
    try {
      portfolioData = JSON.parse(cached);
      console.log("Loaded cached database from browser Storage.");
      sanitizeNewVideo();
      return;
    } catch (e) {
      console.error("Failed to parse cached data:", e);
    }
  }

  // Default Fallback
  portfolioData = JSON.parse(JSON.stringify(INITIAL_DATA));
  console.log("No data stored. Loaded fresh baseline.");
  sanitizeNewVideo();
}

function sanitizeNewVideo() {
  let needsSave = false;
  if (portfolioData && portfolioData.items) {
    portfolioData.items.forEach(item => {
      if (item.title === 'New Video' || item.title === 'NEW VIDEO') {
        item.title = 'Utre';
        needsSave = true;
      }
      if (item.category === 'New Video' || item.category === 'NEW VIDEO') {
        item.category = 'Utre';
        needsSave = true;
      }

      // Restore default gallery images and thumbnails if they are lost, empty, or corrupted in cache/Firestore
      const defaultItem = INITIAL_DATA.items.find(d => {
        if (d.id === item.id) return true;
        if (d.title && item.title) {
          const t1 = d.title.toLowerCase().trim();
          const t2 = item.title.toLowerCase().trim();
          if (t1 === t2) return true;
          if (t1.includes('cosegg') && t2.includes('cosegg')) return true;
          if (t1.includes('utre') && t2.includes('utre')) return true;
          if (t1.includes('saynid') && t2.includes('saynid')) return true;
          if (t1.includes('nonandnon') && t2.includes('nonandnon')) return true;
        }
        return false;
      });
      if (defaultItem) {
        const isBrandPhoto = (item.category && (
          item.category.toUpperCase().includes('PHOTO') ||
          item.category.toUpperCase().includes('SAYNID') ||
          item.category.toUpperCase().includes('COSEGG') ||
          item.category.toUpperCase().includes('NONANDNON') ||
          item.category.toUpperCase().includes('UTRE')
        )) || (defaultItem.category && defaultItem.category.toUpperCase().includes('PHOTO'));
        
        const hasValidImages = item.images && item.images.length > 0 && item.images.every(img => img && (img.startsWith('http') || img.startsWith('data:')));
        if (!hasValidImages || (isBrandPhoto && defaultItem.images && item.images.length < defaultItem.images.length)) {
          if (defaultItem.images && defaultItem.images.length > 0) {
            item.images = [...defaultItem.images];
            needsSave = true;
          }
        }
        if (!item.thumbnailUrl || item.thumbnailUrl.trim() === "" || (!item.thumbnailUrl.startsWith("http") && !item.thumbnailUrl.startsWith("data:image/"))) {
          item.thumbnailUrl = defaultItem.thumbnailUrl || "";
          needsSave = true;
        }
      }
    });
  }

  if (needsSave) {
    console.log("Auto-recovered corrupted images or data fields. Saving fixed database state...");
    localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
    setTimeout(() => {
      savePortfolioData();
    }, 1000);
  }
}

// Save Portfolio Data
async function savePortfolioData() {
  await optimizePortfolioSize();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
  
  if (db) {
    try {
      const { doc, setDoc } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js");
      const docRef = doc(db, FIRESTORE_DOC_PATH);
      await setDoc(docRef, portfolioData);
      console.log("Database written to Cloud Firestore successfully.");
    } catch (err) {
      console.error("Firestore write failed:", err);
    }
  }
}

// YouTube Utility Helpers
function getYoutubeId(url) {
  if (!url) return '';
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : '';
}

function getYoutubeEmbedUrl(url) {
  const id = getYoutubeId(url);
  if (id) {
    return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&playsinline=1&enablejsapi=1`;
  }
  // Support Vimeo as well just in case:
  if (url && url.includes('vimeo.com')) {
    const vimeoId = url.split('/').pop();
    return `https://player.vimeo.com/video/${vimeoId}?autoplay=1&muted=1&playsinline=1`;
  }
  return '';
}

// Render Core Portfolio Contents
function render() {
  if (!portfolioData) return;

  // 1. Core Profile Details
  const heroImg = $('#hero-bg-img');
  if (heroImg) {
    heroImg.src = portfolioData.heroImage || "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&q=80&w=2000";
    heroImg.referrerPolicy = "no-referrer";
  }
  
  // Update fields with dynamic values
  bindTextField('heroTagline', 'Visual Storyteller');
  bindTextField('heroHeadline', '3초 안에 시선을\n붙잡는 촬영');
  bindTextField('heroParagraph', '장면의 몰입도를 설계하는 영상 촬영자');
  bindTextField('heroBtnWorks', 'View Works');
  bindTextField('heroBtnMore', 'Discover More');
  
  bindTextField('aboutName', portfolioData.name || '전승문');
  bindTextField('aboutRole', portfolioData.role || 'JEON SEUNG MOON');
  bindTextField('aboutHeadline', portfolioData.aboutHeadline || '프레임이 완성되어 가는 과정을 즐기는 사람');
  bindTextField('aboutDescription', portfolioData.about || '');
  bindTextField('aboutGoal', portfolioData.goal || '');

  // Section titles
  bindTextField('worksHeader', portfolioData.sectionTitles?.works || 'Activity History');
  bindTextField('experienceHeader', portfolioData.sectionTitles?.experience || 'Experience Journey');
  bindTextField('contactHeadline', portfolioData.sectionTitles?.contactHeadline || '다음 프레임의 과정을 함께하고 싶습니다.');
  
  // Render contact info via bindTextField for direct editing
  bindTextField('contactEmail', portfolioData.contact?.email || 'hollegate@naver.com');
  bindTextField('contactPhone', portfolioData.contact?.phone || '010-6550-8891');

  // Render footer copyright fields
  bindTextField('footerCopyright', portfolioData.footerCopyright || '© 2026 JEON SEUNG MOON. ALL RIGHTS RESERVED.');
  bindTextField('footerPortfolioText', portfolioData.footerPortfolioText || 'CINEMATOGRAPHER PORTFOLIO');

  // 2. Render Experiences Timeline
  renderExperiences();

  // 3. Render Works Gallery & Dynamic Filter Categories
  renderWorks();
}

// Variables for keeping track of currently active Style/Format editor session
let activeEditorKey = '';
let activeEditorElement = null;

let selectedFontFamily = 'font-sans';
let selectedFontSize = 'text-base';
let selectedFontWeight = 'font-semibold';
let selectedAlign = 'text-left';

// Open Rich style customization editor modal
function openRichEditor(key, element, defaultValue) {
  activeEditorKey = key;
  activeEditorElement = element;

  const modal = $('#rich-style-editor-modal');
  const textarea = $('#editor-text-content');
  if (!modal || !textarea) return;

  // Read current value and textStyles custom settings
  let text = defaultValue;
  let style = {};
  if (portfolioData.textStyles?.[key]) {
    text = portfolioData.textStyles[key].text !== undefined ? portfolioData.textStyles[key].text : defaultValue;
    style = portfolioData.textStyles[key];
  } else {
    // Parse current DOM classes as defaults so formatting buttons reflect the page immediately
    const classList = Array.from(element.classList);
    style.fontFamily = classList.find(c => c === 'font-sans' || c === 'font-mono' || c === 'font-space') || 'font-sans';
    style.fontSize = classList.find(c => c.startsWith('text-') && !['text-white','text-slate-200','text-zinc-400','text-zinc-500','text-violet-500','text-violet-400','text-emerald-400','text-slate-400','text-center','text-left','text-right'].includes(c)) || 'text-base';
    style.fontWeight = classList.find(c => c.startsWith('font-') && c !== 'font-sans' && c !== 'font-mono' && c !== 'font-space') || 'font-semibold';
    style.align = classList.find(c => c === 'text-left' || c === 'text-center' || c === 'text-right') || 'text-left';
    style.letterSpacing = classList.find(c => c.startsWith('tracking-')) || 'tracking-normal';
    style.lineHeight = classList.find(c => c.startsWith('leading-')) || 'leading-normal';
    style.textColor = classList.find(c => c.startsWith('text-') && ['text-white','text-slate-200','text-zinc-400','text-zinc-500','text-violet-500','text-violet-400','text-emerald-400','text-slate-400'].includes(c)) || 'text-slate-200';
  }

  // Remove trailing penciling span from text edit just in case
  if (text.endsWith('✏️')) text = text.slice(0, -2).trim();

  textarea.value = text;

  // Update selection states and visuals
  selectedFontFamily = style.fontFamily || 'font-sans';
  selectedFontSize = style.fontSize || 'text-base';
  selectedFontWeight = style.fontWeight || 'font-semibold';
  selectedAlign = style.align || 'text-left';

  $('#editor-letter-spacing').value = style.letterSpacing || 'tracking-normal';
  $('#editor-line-height').value = style.lineHeight || 'leading-normal';
  $('#editor-text-color').value = style.textColor || 'text-slate-200';

  updateButtonStates();
  showModal(modal);

  modal.querySelector('#editor-cancel-btn').onclick = () => {
    closeModal(modal);
  };
  const closeBtn = modal.querySelector('.close-modal');
  if (closeBtn) {
    closeBtn.onclick = () => {
      closeModal(modal);
    };
  }
}

// Update highlighting of active formatting buttons
function updateButtonStates() {
  $$('#editor-font-family button').forEach(btn => {
    const isSelected = btn.getAttribute('data-val') === selectedFontFamily;
    btn.className = isSelected 
      ? "px-4 py-2.5 bg-violet-600 border border-violet-500 rounded-xl text-[10px] font-black text-white transition-all cursor-pointer"
      : "px-4 py-2.5 bg-white/5 border border-white/10 hover:border-violet-500 rounded-xl text-[10px] font-black text-white/60 hover:text-white transition-all cursor-pointer";
  });

  $$('#editor-font-size button').forEach(btn => {
    const isSelected = btn.getAttribute('data-val') === selectedFontSize;
    btn.className = isSelected 
      ? "px-2.5 py-1.5 bg-violet-600 border border-violet-500 rounded-lg text-[10px] font-black text-white transition-all cursor-pointer"
      : "px-2.5 py-1.5 bg-white/5 border border-white/10 hover:border-violet-500 rounded-lg text-[10px] font-black text-white/60 hover:text-white transition-all cursor-pointer";
  });

  $$('#editor-font-weight button').forEach(btn => {
    const isSelected = btn.getAttribute('data-val') === selectedFontWeight;
    btn.className = isSelected 
      ? "px-4 py-2 bg-violet-600 border border-violet-500 rounded-xl text-[10px] font-black text-white transition-all cursor-pointer"
      : "px-4 py-2 bg-white/5 border border-white/10 hover:border-violet-500 rounded-xl text-[10px] font-black text-white/60 hover:text-white transition-all cursor-pointer";
  });

  $$('#editor-align button').forEach(btn => {
    const isSelected = btn.getAttribute('data-val') === selectedAlign;
    btn.className = isSelected 
      ? "flex-1 py-2.5 bg-violet-600 border border-violet-500 rounded-xl text-[10px] font-black text-white transition-all cursor-pointer flex items-center justify-center gap-1"
      : "flex-1 py-2.5 bg-white/5 border border-white/10 hover:border-violet-500 rounded-xl text-[10px] font-black text-white/60 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1";
  });
}

// Bind editable text values to elements with dynamic classes styles
function bindTextField(key, defaultValue) {
  const elements = $$(`[data-field="${key}"]`);
  if (elements.length === 0) return;
  
  let text = defaultValue;
  let styleObj = null;

  if (portfolioData.textStyles?.[key]) {
    text = portfolioData.textStyles[key].text !== undefined ? portfolioData.textStyles[key].text : defaultValue;
    styleObj = portfolioData.textStyles[key];
  } else {
    // Check main DB fallback fields
    if (key === 'aboutName') text = portfolioData.name || defaultValue;
    else if (key === 'aboutRole') text = portfolioData.role || defaultValue;
    else if (key === 'aboutHeadline') text = portfolioData.aboutHeadline || defaultValue;
    else if (key === 'aboutDescription') text = portfolioData.about || defaultValue;
    else if (key === 'aboutGoal') text = portfolioData.goal || defaultValue;
    else if (key === 'worksHeader') text = portfolioData.sectionTitles?.works || defaultValue;
    else if (key === 'experienceHeader') text = portfolioData.sectionTitles?.experience || defaultValue;
    else if (key === 'contactHeadline') text = portfolioData.sectionTitles?.contactHeadline || defaultValue;
    else if (key === 'contactEmail') text = portfolioData.contact?.email || defaultValue;
    else if (key === 'contactPhone') text = portfolioData.contact?.phone || defaultValue;
    else if (key === 'footerCopyright') text = portfolioData.footerCopyright || defaultValue;
    else if (key === 'footerPortfolioText') text = portfolioData.footerPortfolioText || defaultValue;
  }

  // Globally replace any occurrences of 'New Video' or 'NEW VIDEO' with 'Utre' as requested
  if (text && typeof text === 'string') {
    text = text.replace(/new video/gi, 'Utre');
  }

  elements.forEach(element => {
    // Clean up any previously added edit buttons
    const existingBtn = element.querySelector('.field-edit-btn');
    if (existingBtn) existingBtn.remove();

    // Preserve linebreaks beautifully
    element.textContent = text || defaultValue;
    if (element.tagName === 'P' || element.classList.contains('whitespace-pre-wrap') || element.classList.contains('whitespace-pre-line')) {
      // Normal prewrap
    } else {
      element.style.whiteSpace = 'pre-line';
    }

    // Apply custom typography configuration formatting styles
    if (styleObj) {
      const categoriesToClear = [
        'font-sans', 'font-mono', 'font-space',
        'text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl', 'text-4xl', 'text-5xl', 'text-6xl', 'text-7xl', 'text-8xl',
        'font-normal', 'font-medium', 'font-semibold', 'font-bold', 'font-extrabold', 'font-black',
        'tracking-tighter', 'tracking-tight', 'tracking-normal', 'tracking-wide', 'tracking-wider', 'tracking-widest',
        'text-left', 'text-center', 'text-right',
        'leading-none', 'leading-tight', 'leading-snug', 'leading-normal', 'leading-relaxed', 'leading-loose',
        'text-white', 'text-slate-200', 'text-zinc-400', 'text-zinc-500', 'text-violet-500', 'text-violet-400', 'text-emerald-400', 'text-slate-400'
      ];
      categoriesToClear.forEach(cls => element.classList.remove(cls));

      // Remove any responsive versions of font size, font weight, colors, align etc. to ensure custom styles take priority
      const classListCopy = Array.from(element.classList);
      classListCopy.forEach(cls => {
        if (styleObj.fontFamily && (cls.endsWith('font-sans') || cls.endsWith('font-mono') || cls.endsWith('font-space'))) {
          element.classList.remove(cls);
        }
        if (styleObj.fontSize && (
          cls.match(/^(sm|md|lg|xl|2xl):text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl)$/) ||
          (cls.startsWith('text-') && !['text-white','text-slate-200','text-zinc-400','text-zinc-500','text-violet-500','text-violet-400','text-emerald-400','text-slate-400'].includes(cls))
        )) {
          element.classList.remove(cls);
        }
        if (styleObj.fontWeight && (
          cls.match(/^(sm|md|lg|xl|2xl):font-(normal|medium|semibold|bold|extrabold|black)$/) ||
          (cls.startsWith('font-') && cls !== 'font-sans' && cls !== 'font-mono' && cls !== 'font-space')
        )) {
          element.classList.remove(cls);
        }
        if (styleObj.align && (
          cls.match(/^(sm|md|lg|xl|2xl):text-(left|center|right|justify)$/) ||
          cls === 'text-left' || cls === 'text-center' || cls === 'text-right'
        )) {
          element.classList.remove(cls);
        }
        if (styleObj.letterSpacing && (
          cls.match(/^(sm|md|lg|xl|2xl):tracking-/) ||
          cls.startsWith('tracking-')
        )) {
          element.classList.remove(cls);
        }
        if (styleObj.lineHeight && (
          cls.match(/^(sm|md|lg|xl|2xl):leading-/) ||
          cls.startsWith('leading-')
        )) {
          element.classList.remove(cls);
        }
        if (styleObj.textColor && (
          cls.match(/^(sm|md|lg|xl|2xl):text-/) ||
          (cls.startsWith('text-') && ['text-white','text-slate-200','text-zinc-400','text-zinc-500','text-violet-500','text-violet-400','text-emerald-400','text-slate-400'].includes(cls))
        )) {
          element.classList.remove(cls);
        }
      });

      if (styleObj.fontFamily) element.classList.add(styleObj.fontFamily);
      if (styleObj.fontSize) element.classList.add(styleObj.fontSize);
      if (styleObj.fontWeight) element.classList.add(styleObj.fontWeight);
      if (styleObj.align) element.classList.add(styleObj.align);
      if (styleObj.letterSpacing) element.classList.add(styleObj.letterSpacing);
      if (styleObj.lineHeight) element.classList.add(styleObj.lineHeight);
      if (styleObj.textColor) element.classList.add(styleObj.textColor);
    }

    element.style.cursor = isAdmin ? 'pointer' : 'inherit';
    
    if (isAdmin) {
      element.classList.add('hover:ring-1', 'hover:ring-violet-500/50', 'rounded-lg', 'transition-all');
      if (getComputedStyle(element).position === 'static') {
        element.style.position = 'relative';
      }
      
      const editBtn = document.createElement('span');
      editBtn.className = "field-edit-btn inline-flex ml-2 align-middle bg-violet-600 hover:bg-violet-500 text-white p-1 rounded-md shadow-md transition-all cursor-pointer items-center justify-center";
      editBtn.innerHTML = `<i data-lucide="pencil" class="w-3 h-3"></i>`;
      editBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        openRichEditor(key, element, text || defaultValue);
      };
      element.appendChild(editBtn);
      lucide.createIcons();
    } else {
      element.classList.remove('hover:ring-1', 'hover:ring-violet-500/50', 'rounded-lg');
    }

    element.onpointerdown = (e) => {
      if (!isAdmin) return;
      if (e.detail === 2) { // Double click
        e.preventDefault();
        openRichEditor(key, element, text || defaultValue);
      }
    };
  });
}

// Render Experiences Timeline
function renderExperiences() {
  const container = $('#experiences-container');
  if (!container) return;
  container.innerHTML = '';

  if (!portfolioData.experiences || portfolioData.experiences.length === 0) {
    container.innerHTML = `<p class="text-zinc-500 font-medium tracking-tight">등록된 경험 여정이 없습니다.</p>`;
    return;
  }

  portfolioData.experiences.forEach((exp, idx) => {
    const item = document.createElement('div');
    item.className = "flex gap-8 items-start group relative";
    
    // Explicitly enforce alignment left on the experience item descriptions to prevent margins indent bugs
    item.innerHTML = `
      <div class="relative pt-2">
        <div class="w-2.5 h-2.5 rounded-full bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.8)] z-10 relative"></div>
        <div class="absolute top-4 left-1/2 -translate-x-1/2 w-[1px] h-full bg-white/10 group-last:hidden"></div>
      </div>
      <div class="flex-1 space-y-3 pb-8">
        <div class="flex items-center justify-between gap-4">
          <span data-field="exp-period-${exp.id}" class="text-violet-500 font-black text-xs md:text-sm tracking-widest block uppercase">${exp.period}</span>
          ${isAdmin ? `
            <div class="flex items-center gap-1.5 z-30">
              <button class="delete-exp-btn text-zinc-600 hover:text-red-500 transition-colors p-1 cursor-pointer" data-id="${exp.id}" title="경험 항목 삭제">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>
          ` : ''}
        </div>
        <div class="space-y-1.5 text-left">
          <h6 data-field="exp-title-${exp.id}" class="text-white text-xl md:text-2xl font-black tracking-tight group-hover:text-violet-400 transition-colors leading-tight text-left">
            ${exp.title}
          </h6>
          <p data-field="exp-desc-${exp.id}" class="text-zinc-500 text-sm md:text-base font-semibold tracking-tight whitespace-pre-wrap leading-relaxed max-w-xl text-left" style="text-align: left !important; text-indent: 0 !important; margin-left: 0 !important; padding-left: 0 !important;">
            ${exp.description ? exp.description.trim() : ''}
          </p>
        </div>
      </div>
    `;
    container.appendChild(item);

    // Apply double-clicking style custom settings for timeline items too
    bindTextField(`exp-period-${exp.id}`, exp.period);
    bindTextField(`exp-title-${exp.id}`, exp.title);
    bindTextField(`exp-desc-${exp.id}`, exp.description);
  });

  // Attach delete events for experiences
  if (isAdmin) {
    $$('.delete-exp-btn').forEach(btn => {
      btn.onclick = async (e) => {
        e.stopPropagation();
        const id = e.currentTarget.getAttribute('data-id');
        if (confirm("정말 이 경험 항목을 삭제하시겠습니까?")) {
          portfolioData.experiences = portfolioData.experiences.filter(exp => exp.id !== id);
          await savePortfolioData();
          render();
        }
      };
    });
  }

  lucide.createIcons();
}

// Render Works Gallery Category & Items
function renderWorks() {
  const categoryNav = $('#category-nav');
  const worksContainer = $('#works-container');
  if (!categoryNav || !worksContainer) return;

  // Group items by category
  const groupedItems = portfolioData.items.reduce((groups, item) => {
    let category = item.category || 'Uncategorized';
    if (category.toLowerCase().includes('new video') || category.toLowerCase() === 'new video') {
      category = 'Utre';
    }
    if (!groups[category]) groups[category] = [];
    groups[category].push(item);
    return groups;
  }, {});

  // Render Category Navigation anchors
  categoryNav.innerHTML = '';
  Object.keys(groupedItems).forEach(cat => {
    let tabName = portfolioData.categoryTitles?.[cat] || cat;
    if (tabName.toLowerCase() === 'new video') tabName = 'Utre';

    const btn = document.createElement('button');
    btn.className = "liquid-glass text-[10px] font-black tracking-[0.2em] px-8 py-3 rounded-xl border border-white/10 hover:border-violet-500/40 text-white/40 hover:text-white hover:bg-violet-500/10 transition-all duration-500 uppercase cursor-pointer whitespace-nowrap";
    btn.textContent = tabName;
    btn.onclick = () => {
      const target = document.getElementById(`category-section-${cat}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    categoryNav.appendChild(btn);
  });

  // Render grouped items list
  worksContainer.innerHTML = '';
  Object.entries(groupedItems).forEach(([category, items]) => {
    const categorySection = document.createElement('div');
    categorySection.id = `category-section-${category}`;
    categorySection.className = "scroll-mt-32 border-b border-white/5 pb-24 mb-24 last:border-0 last:pb-0 last:mb-0";
    
    let catTitle = portfolioData.categoryTitles?.[category] || category;
    if (catTitle.toLowerCase() === 'new video') catTitle = 'Utre';

    categorySection.innerHTML = `
      <div class="flex items-center gap-6 mb-16">
        <h4 data-field="cat-title-${category}" class="text-2xl font-black text-white/20 tracking-[0.4em] uppercase whitespace-nowrap flex items-center gap-2">
          ${catTitle}
        </h4>
        <div class="flex-1 h-[1px] bg-gradient-to-r from-white/10 to-transparent"></div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24 items-grid"></div>
    `;

    const grid = categorySection.querySelector('.items-grid');
    worksContainer.appendChild(categorySection);

    // Apply bindTextField to dynamic category header title
    bindTextField(`cat-title-${category}`, catTitle);

    // Sort items by order
    const sortedItems = items.sort((a, b) => a.order - b.order);
    
    // Group SONY/Flovit elements to dynamic collection cards if necessary
    const processedItems = [];
    const seenGroups = new Set();

    sortedItems.forEach(item => {
      if (item.group) {
        if (!seenGroups.has(item.group)) {
          seenGroups.add(item.group);
          const groupItemsList = sortedItems.filter(i => i.group === item.group);
          processedItems.push({
            ...item,
            isGroup: true,
            groupCount: groupItemsList.length,
            groupItems: groupItemsList
          });
        }
      } else {
        processedItems.push(item);
      }
    });

    processedItems.forEach(item => {
      const card = document.createElement('div');
      card.className = "group relative flex flex-col";
      
      const upperCategory = category.toUpperCase().trim();
      const itemCatUpper = (item.category || '').toUpperCase().trim();

      // Look up default baseline item to guarantee robust fallback checks
      const defaultItem = INITIAL_DATA.items.find(d => {
        if (d.id === item.id) return true;
        if (d.title && item.title) {
          const t1 = d.title.toLowerCase().trim();
          const t2 = item.title.toLowerCase().trim();
          if (t1 === t2) return true;
          if (t1.includes('cosegg') && t2.includes('cosegg')) return true;
          if (t1.includes('utre') && t2.includes('utre')) return true;
          if (t1.includes('saynid') && t2.includes('saynid')) return true;
          if (t1.includes('nonandnon') && t2.includes('nonandnon')) return true;
        }
        return false;
      });

      // Thumbnail resolution logic: prioritize custom base64, then high resolution maxresdefault.jpg
      let thumbUrl = item.thumbnailUrl;
      const ytId = getYoutubeId(item.videoUrl);

      if (item.isGroup) {
        thumbUrl = portfolioData.groupCovers?.[item.group] || item.thumbnailUrl || (ytId ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : '');
      } else {
        thumbUrl = item.thumbnailUrl || (item.images && item.images[0]) || (itemCatUpper === 'COMMERCE' ? 'https://images.unsplash.com/photo-1460881680858-30d872d5b530?q=80&w=1200' : (ytId ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : ''));
      }

      // Base card visual body
      let cardBodyHTML = '';
      if (item.isGroup) {
        // Group Stack Collection Card
        cardBodyHTML = `
          <div class="aspect-video relative overflow-hidden bg-slate-900 border border-white/5 rounded-lg mb-8 group-hover:border-violet-500/50 transition-all duration-700 shadow-2xl flex items-center justify-center cursor-pointer collection-trigger" data-group="${item.group}">
            <img src="${thumbUrl}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60" alt="${item.title}" referrerpolicy="no-referrer">
            <div class="absolute top-4 right-4 z-20">
              <div class="liquid-glass border-white/20 px-4 py-2 rounded-xl flex items-center gap-2">
                <i data-lucide="layers" class="w-3.5 h-3.5 text-violet-400"></i>
                <span class="text-white text-xs font-bold">${item.groupCount} Videos</span>
              </div>
            </div>
            <div class="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10 transition-transform group-hover:scale-110">
               <div class="w-16 h-16 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center backdrop-blur-md">
                  <i data-lucide="film" class="w-8 h-8 text-white"></i>
               </div>
               <span class="text-[10px] tracking-[0.3em] font-black text-white/70 uppercase">Collection Series</span>
            </div>
            <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            ${isAdmin ? `
              <div class="absolute top-4 left-4 z-30 flex gap-2">
                <label class="p-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white transition-all shadow-xl border border-violet-500/30 cursor-pointer flex items-center gap-1 font-bold text-[10px] tracking-wider">
                  <i data-lucide="camera" class="w-3.5 h-3.5"></i>
                  <span>커버 업로드</span>
                  <input type="file" accept="image/*" class="hidden cover-upload-input" data-group="${item.group}">
                </label>
              </div>
            ` : ''}
          </div>
        `;
      } else if (
        upperCategory === 'BRAND PHOTO' || upperCategory === 'PHOTO' ||
        itemCatUpper === 'BRAND PHOTO' || itemCatUpper === 'PHOTO' ||
        upperCategory.includes('SAYNID') || itemCatUpper.includes('SAYNID') ||
        upperCategory.includes('COSEGG') || itemCatUpper.includes('COSEGG') ||
        upperCategory.includes('NONANDNON') || itemCatUpper.includes('NONANDNON') ||
        upperCategory.includes('UTRE') || itemCatUpper.includes('UTRE') ||
        (item.images && item.images.length > 0) ||
        (defaultItem && defaultItem.category && defaultItem.category.toUpperCase().includes('PHOTO'))
      ) {
        // Brand Photo Slideshow trigger card
        cardBodyHTML = `
          <div class="aspect-video relative overflow-hidden bg-slate-900 border border-white/5 rounded-lg mb-8 group-hover:border-violet-500/50 transition-all duration-700 shadow-2xl flex items-center justify-center cursor-pointer photo-trigger" data-id="${item.id}">
            <img src="${thumbUrl}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="${item.title}" referrerpolicy="no-referrer">
            <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2.5 backdrop-blur-sm">
               <button class="liquid-glass text-white font-bold tracking-widest text-[10px] px-6 py-3 h-auto rounded-xl border-white/20 min-w-[140px] uppercase pointer-events-none">more</button>
            </div>
          </div>
        `;
      } else if (upperCategory === 'COMMERCE' || itemCatUpper === 'COMMERCE') {
        // Live Commerce Case Study trigger card
        cardBodyHTML = `
          <div class="aspect-video relative overflow-hidden bg-slate-900 border border-white/5 rounded-lg mb-8 group-hover:border-violet-500/50 transition-all duration-700 shadow-2xl flex items-center justify-center cursor-pointer commerce-trigger" data-id="${item.id}">
            <img src="${thumbUrl}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="${item.title}" referrerpolicy="no-referrer">
            <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2.5 backdrop-blur-sm">
               <button class="liquid-glass text-white font-bold tracking-widest text-[10px] px-6 py-3 h-auto rounded-xl border-white/20 min-w-[140px] uppercase pointer-events-none">Open Case Study</button>
            </div>
          </div>
        `;
      } else {
        // Standard video player card (Popup triggers for seamless performance)
        cardBodyHTML = `
          <div class="aspect-video relative overflow-hidden bg-slate-900 border border-white/5 rounded-lg mb-8 group-hover:border-violet-500/50 transition-all duration-700 shadow-2xl flex items-center justify-center cursor-pointer video-trigger" data-url="${item.videoUrl}">
            <img src="${thumbUrl}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-85" alt="${item.title}" referrerpolicy="no-referrer">
            <div class="absolute inset-0 flex flex-col items-center justify-center gap-2.5 z-10 transition-transform group-hover:scale-110">
               <div class="w-14 h-14 rounded-full bg-violet-600/30 border border-violet-500/40 flex items-center justify-center backdrop-blur-md">
                  <i data-lucide="play" class="w-6 h-6 text-white ml-0.5"></i>
               </div>
            </div>
            <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            ${isAdmin ? `
              <div class="absolute top-4 left-4 z-30 flex gap-2">
                <label class="p-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white transition-all shadow-xl border border-violet-500/30 cursor-pointer flex items-center gap-1 font-bold text-[10px] tracking-wider">
                  <i data-lucide="camera" class="w-3.5 h-3.5"></i>
                  <span>썸네일 업로드</span>
                  <input type="file" accept="image/*" class="hidden thumb-upload-input" data-id="${item.id}">
                </label>
              </div>
            ` : ''}
          </div>
        `;
      }

      // Display card details
      let itemCatDisplay = item.isGroup ? 'COLLECTION' : (item.category || 'PROJECT');
      if (itemCatDisplay.toLowerCase() === 'new video') itemCatDisplay = 'Utre';

      card.innerHTML = `
        ${cardBodyHTML}
        <div class="flex-1 flex flex-col relative">
          ${isAdmin ? `
            <div class="absolute top-0 right-0 flex gap-1 z-30">
              <button class="edit-item-btn p-2 bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 rounded-lg border border-white/5 hover:border-violet-500/40 cursor-pointer" data-id="${item.id}">
                <i data-lucide="edit" class="w-3.5 h-3.5"></i>
              </button>
              <button class="delete-item-btn p-2 bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-red-500 rounded-lg border border-white/5 hover:border-red-500/40 cursor-pointer" data-id="${item.id}">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          ` : ''}
          <div class="flex items-center gap-3 mb-3">
             <span class="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/5 text-violet-400 font-mono text-[9px] tracking-wider font-extrabold uppercase">
               ${itemCatDisplay}
             </span>
             ${item.group ? `
               <span class="text-zinc-500 font-mono text-[9px] tracking-widest font-extrabold uppercase flex items-center gap-1.5">
                 <i data-lucide="folder" class="w-3 h-3"></i> ${item.group}
               </span>
             ` : ''}
          </div>
          
          <h5 class="text-white text-xl md:text-2xl font-black tracking-tight mb-3 leading-tight group-hover:text-violet-400 transition-colors">
            ${item.title}
          </h5>
          
          <p class="text-zinc-400 text-xs md:text-sm font-semibold tracking-tight leading-relaxed mb-6 max-w-xl">
            ${item.description}
          </p>

          ${item.role ? `
            <div class="mt-auto pt-6 border-t border-white/5 flex gap-4 items-center">
               <div class="w-7 h-7 rounded-lg bg-violet-600/10 border border-violet-500/20 flex items-center justify-center flex-shrink-0">
                  <i data-lucide="users" class="w-3.5 h-3.5 text-violet-400"></i>
               </div>
               <div>
                  <span class="text-zinc-600 text-[10px] font-black tracking-widest block uppercase mb-0.5">Role & Task</span>
                  <span class="text-white text-xs md:text-sm font-semibold tracking-tight block">${item.role}</span>
               </div>
            </div>
          ` : ''}
        </div>
      `;
      grid.appendChild(card);
    });
  });

  // Attach group trigger modals
  $$('.collection-trigger').forEach(el => {
    el.onclick = (e) => {
      if (e.target.closest('label') || e.target.closest('input')) return;
      const groupName = el.getAttribute('data-group');
      const filtered = portfolioData.items.filter(i => i.group === groupName).sort((a,b)=>a.order - b.order);
      openCollectionModal(groupName, filtered);
    };
  });

  // Attach photo triggers
  $$('.photo-trigger').forEach(el => {
    el.onclick = () => {
      const id = el.getAttribute('data-id');
      const item = portfolioData.items.find(i => i.id === id);
      openPhotoGalleryModal(item);
    };
  });

  // Attach commerce triggers
  $$('.commerce-trigger').forEach(el => {
    el.onclick = () => {
      const id = el.getAttribute('data-id');
      const item = portfolioData.items.find(i => i.id === id);
      openCommerceModal(item);
    };
  });

  // Attach standard video triggers
  $$('.video-trigger').forEach(el => {
    el.onclick = (e) => {
      if (e.target.closest('label') || e.target.closest('input')) return;
      const url = el.getAttribute('data-url');
      openVideoModal(url);
    };
  });

  // Attach custom Admin inputs
  if (isAdmin) {
    // Thumb upload
    $$('.thumb-upload-input').forEach(input => {
      input.onchange = async (e) => {
        const file = e.target.files?.[0];
        const id = input.getAttribute('data-id');
        if (file) {
          const base64 = await compressImage(file);
          portfolioData.items = portfolioData.items.map(i => i.id === id ? { ...i, thumbnailUrl: base64 } : i);
          await savePortfolioData();
          render();
        }
      };
    });

    // Group cover upload
    $$('.cover-upload-input').forEach(input => {
      input.onchange = async (e) => {
        const file = e.target.files?.[0];
        const group = input.getAttribute('data-group');
        if (file) {
          const base64 = await compressImage(file);
          if (!portfolioData.groupCovers) portfolioData.groupCovers = {};
          portfolioData.groupCovers[group] = base64;
          await savePortfolioData();
          render();
        }
      };
    });

    // Edit item button
    $$('.edit-item-btn').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        const item = portfolioData.items.find(i => i.id === id);
        openItemFormModal(item);
      };
    });

    // Delete item button
    $$('.delete-item-btn').forEach(btn => {
      btn.onclick = async () => {
        const id = btn.getAttribute('data-id');
        if (confirm("정말 이 작품을 갤러리에서 삭제하시겠습니까?")) {
          portfolioData.items = portfolioData.items.filter(i => i.id !== id);
          await savePortfolioData();
          render();
        }
      };
    });
  }

  lucide.createIcons();
}

// ==========================================
// 4. Overlays & Modals implementations
// ==========================================

// Global close helper
function setupCloseOnEscape(modalEl) {
  const handler = (e) => {
    if (e.key === "Escape") {
      closeModal(modalEl);
      document.removeEventListener('keydown', handler);
    }
  };
  document.addEventListener('keydown', handler);
}

function closeModal(modalEl) {
  modalEl.classList.add('opacity-0');
  modalEl.classList.remove('flex');
  modalEl.classList.add('hidden');
  document.body.style.overflow = '';

  // Stop any playing video iframes inside this modal
  modalEl.querySelectorAll('iframe').forEach(iframe => {
    iframe.src = '';
  });
  if (modalEl.id === 'collection-browser-modal') {
    const container = $('#collection-items-container');
    if (container) container.innerHTML = '';
  }
}

function showModal(modalEl) {
  modalEl.classList.remove('hidden');
  modalEl.classList.add('flex');
  setTimeout(() => modalEl.classList.remove('opacity-0'), 20);
  document.body.style.overflow = 'hidden';
  setupCloseOnEscape(modalEl);
}

// A. Standard YouTube Player Overlay Modal
function openVideoModal(url) {
  const modal = $('#video-player-modal');
  const iframe = $('#video-player-iframe');
  if (!modal || !iframe) return;

  const embedUrl = getYoutubeEmbedUrl(url);
  if (!embedUrl) {
    alert("올바른 유튜브 링크가 아닙니다.");
    return;
  }

  iframe.src = embedUrl;
  showModal(modal);

  modal.querySelector('.close-modal').onclick = () => {
    iframe.src = '';
    closeModal(modal);
  };
}

// B. SONY & Flovit Collection Series browser modal
function openCollectionModal(groupName, itemsList) {
  const modal = $('#collection-browser-modal');
  const container = $('#collection-items-container');
  const title = $('#collection-browser-title');
  if (!modal || !container || !title) return;

  const currentGroupTitle = portfolioData.groupTitles?.[groupName] || `${groupName} Series`;
  title.textContent = currentGroupTitle;
  container.innerHTML = '';

  // Apply typography binding for the dynamic group title
  title.setAttribute('data-field', `group-title-${groupName}`);
  bindTextField(`group-title-${groupName}`, currentGroupTitle);

  itemsList.forEach((item, idx) => {
    // Real-time recovery from baseline to avoid any image/thumbnail loss or corruption
    const defaultItem = INITIAL_DATA.items.find(d => d.id === item.id);
    if (defaultItem) {
      if (!item.thumbnailUrl) {
        item.thumbnailUrl = defaultItem.thumbnailUrl || "";
      }
      if (!item.images || item.images.length === 0) {
        item.images = defaultItem.images ? [...defaultItem.images] : [];
      }
    }

    const card = document.createElement('div');
    card.className = "bg-white/5 border border-white/5 rounded-2xl p-5 hover:bg-white/10 hover:border-violet-500/20 transition-all duration-300 group flex flex-col gap-4 relative";
    
    const ytId = getYoutubeId(item.videoUrl);
    const thumb = item.thumbnailUrl || (ytId ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=1200');

    card.innerHTML = `
      <div class="w-full aspect-video relative overflow-hidden bg-slate-900 border border-white/5 rounded-xl">
         ${ytId ? `
           <iframe src="https://www.youtube.com/embed/${ytId}?autoplay=0&mute=0&playsinline=1" class="w-full h-full border-0 rounded-xl" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
         ` : `
           <img src="${thumb}" class="w-full h-full object-cover opacity-80" alt="${item.title}" referrerpolicy="no-referrer">
         `}
      </div>
      <div class="flex-1 flex flex-col justify-between">
         <div class="space-y-2">
            <h6 data-field="item-title-${item.id}" class="text-white text-base md:text-lg font-bold tracking-tight group-hover:text-violet-400 transition-colors leading-snug">${item.title}</h6>
            <p data-field="item-desc-${item.id}" class="text-zinc-400 text-xs leading-relaxed line-clamp-3">${item.description || ''}</p>
            ${item.videoUrl ? `
              <a href="${item.videoUrl}" target="_blank" class="inline-flex items-center gap-1 text-zinc-500 hover:text-violet-400 text-[11px] font-semibold transition-colors mt-1">
                <i data-lucide="external-link" class="w-3.5 h-3.5"></i> YouTube에서 직접 보기
              </a>
            ` : ''}
         </div>
         ${item.role ? `
           <div class="flex items-center gap-2 mt-4 text-zinc-500 text-xs pt-3 border-t border-white/5">
             <i data-lucide="users" class="w-3.5 h-3.5 text-violet-400 flex-shrink-0"></i>
             <span data-field="item-role-${item.id}" class="font-medium tracking-tight text-white/80 line-clamp-1">${item.role}</span>
           </div>
         ` : ''}
      </div>
    `;

    container.appendChild(card);

    // Apply double-clicking style editor to items inside the collection browser
    bindTextField(`item-title-${item.id}`, item.title);
    bindTextField(`item-desc-${item.id}`, item.description || '');
    if (item.role) {
      bindTextField(`item-role-${item.id}`, item.role);
    }
  });

  showModal(modal);
  lucide.createIcons();

  modal.querySelector('.close-modal').onclick = () => {
    closeModal(modal);
  };
}

// C. Photo Slideshow Gallery Modal (Refactored to Vertical Scroll Layout)
function openPhotoGalleryModal(item) {
  const modal = $('#photo-gallery-modal');
  if (!modal) return;

  const contentContainer = $('#photo-gallery-modal-content');
  if (!contentContainer) return;

  // Real-time recovery from baseline to avoid any image loss or corruption
  const defaultItem = INITIAL_DATA.items.find(d => {
    if (d.id === item.id) return true;
    if (d.title && item.title) {
      const t1 = d.title.toLowerCase().trim();
      const t2 = item.title.toLowerCase().trim();
      if (t1 === t2) return true;
      if (t1.includes('cosegg') && t2.includes('cosegg')) return true;
      if (t1.includes('utre') && t2.includes('utre')) return true;
      if (t1.includes('saynid') && t2.includes('saynid')) return true;
      if (t1.includes('nonandnon') && t2.includes('nonandnon')) return true;
    }
    return false;
  });
  if (defaultItem) {
    const isBrandPhoto = (item.category && (
      item.category.toUpperCase().includes('PHOTO') ||
      item.category.toUpperCase().includes('SAYNID') ||
      item.category.toUpperCase().includes('COSEGG') ||
      item.category.toUpperCase().includes('NONANDNON') ||
      item.category.toUpperCase().includes('UTRE')
    )) || (defaultItem.category && defaultItem.category.toUpperCase().includes('PHOTO'));
    
    const hasValidImages = item.images && item.images.length > 0 && item.images.every(img => img && (img.startsWith('http') || img.startsWith('data:')));
    if (!hasValidImages || (isBrandPhoto && defaultItem.images && item.images.length < defaultItem.images.length)) {
      item.images = [...defaultItem.images];
    }
    if (!item.thumbnailUrl) {
      item.thumbnailUrl = defaultItem.thumbnailUrl;
    }
  }

  // Compile image lists
  let imgList = [];
  if (item.images && item.images.length > 0) {
    imgList = [...item.images];
  } else {
    imgList = [item.thumbnailUrl || 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200'];
  }

  // EXCLUDE ALL CI/BRAND LOGO images from the carousel to prevent duplicates
  const brandLogosToExclude = [
    "https://i.ibb.co/hJHK8KSw/SAYNID-Ci-1-1.png",
    "https://i.ibb.co/hJL3RKDn/NONANDNON-Ci-1-1.png",
    "https://i.ibb.co/7xwnD979/cosegg-Ci-1-1.png",
    "https://i.ibb.co/chSW1XqP/Flovit-Ci-1.png",
    "https://i.ibb.co/gMsxFyqG/sony-ci.jpg",
    "https://i.ibb.co/C5cFTdJZ/live-studio-ci.png"
  ];
  imgList = imgList.filter(src => src && !brandLogosToExclude.includes(src) && !src.toLowerCase().includes('logo') && !src.toLowerCase().includes('ci-1') && !src.toLowerCase().includes('sony-ci') && !src.toLowerCase().includes('studio-ci'));

  // Fallback in case list is empty after filtering
  if (imgList.length === 0) {
    imgList = [item.thumbnailUrl || 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200'];
  }

  // Render popup inner structure with scrollable masonry vertical image stack
  contentContainer.innerHTML = `
    <!-- Top Details Section -->
    <div class="space-y-4">
       <span class="text-violet-500 text-[10px] font-black tracking-[0.3em] uppercase block">BRAND PHOTO GALLERY</span>
       <h3 id="photo-gallery-title" class="text-3xl md:text-5xl font-black text-white tracking-tight leading-none">${item.title}</h3>
       
       <div class="flex items-center gap-3">
          <div class="w-6 h-6 rounded-lg bg-violet-600/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
             <i data-lucide="users" class="w-3.5 h-3.5"></i>
          </div>
          <span id="photo-gallery-role" class="text-zinc-300 text-xs font-semibold"></span>
       </div>
       
       <p id="photo-gallery-desc" class="text-zinc-400 text-sm md:text-base leading-relaxed whitespace-pre-wrap font-medium border-l-2 border-violet-500/30 pl-4"></p>
    </div>

    <!-- Admin Tools (if logged in) -->
    <div id="photo-gallery-admin-area" class="${isAdmin ? 'border-t border-white/5 pt-6 space-y-4 block' : 'hidden'}">
       ${isAdmin ? `
          <span class="text-[10px] text-zinc-500 font-bold block uppercase tracking-wider">CMS Controls</span>
          <div class="flex flex-wrap gap-3">
            <label class="bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-bold transition-all shadow-md cursor-pointer flex items-center justify-center gap-1.5 text-[10px] h-10 px-6 border border-violet-500/30">
              <i data-lucide="plus" class="w-3.5 h-3.5"></i> 새 이미지 추가하기
              <input type="file" accept="image/*" class="hidden" id="add-gallery-photo">
            </label>
          </div>
       ` : ''}
    </div>

    <!-- Vertically Stacked High Quality Images Grid -->
    <div class="columns-1 md:columns-2 gap-8 space-y-8 mt-12" id="photo-gallery-vertical-images">
       ${imgList.map((src, idx) => `
          <div class="relative rounded-2xl overflow-hidden group shadow-2xl border border-white/5 break-inside-avoid">
             <img src="${src}" class="w-full h-auto block group-hover:scale-[1.02] transition-transform duration-700" alt="Gallery item ${idx}" referrerpolicy="no-referrer">
             <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                <span class="text-white/40 text-[9px] font-mono tracking-wider">Image ${idx + 1} of ${imgList.length}</span>
                ${isAdmin ? `
                   <button class="delete-img-btn p-2 rounded-lg bg-red-600 hover:bg-red-500 text-white cursor-pointer transition-all active:scale-95 text-[10px] font-black flex items-center gap-1" data-index="${idx}">
                      <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                      <span>삭제</span>
                   </button>
                ` : ''}
             </div>
          </div>
       `).join('')}
    </div>

    <!-- Footer Close button -->
    <div class="pt-8 text-center border-t border-white/5">
       <button class="close-modal-btn liquid-glass px-12 py-5 rounded-2xl text-white font-extrabold tracking-widest text-xs border border-white/10 hover:bg-white/10 transition-all cursor-pointer active:scale-95">
          CLOSE GALLERY
       </button>
    </div>
  `;

  // Bind right text metadata inside modal with precision style bindings
  const titleEl = $('#photo-gallery-title');
  const roleEl = $('#photo-gallery-role');
  const descEl = $('#photo-gallery-desc');

  titleEl.setAttribute('data-field', `item-title-${item.id}`);
  roleEl.setAttribute('data-field', `item-role-${item.id}`);
  descEl.setAttribute('data-field', `item-desc-${item.id}`);

  bindTextField(`item-title-${item.id}`, item.title);
  bindTextField(`item-role-${item.id}`, item.role || '현장 운영 및 촬영 진행 보조');
  bindTextField(`item-desc-${item.id}`, item.description || '');

  // Add uploader event if admin
  if (isAdmin) {
    const fileInput = contentContainer.querySelector('#add-gallery-photo');
    if (fileInput) {
      fileInput.onchange = async (e) => {
        const file = e.target.files?.[0];
        if (file) {
          const base64 = await compressImage(file);
          if (!item.images) item.images = [];
          item.images.push(base64);
          await savePortfolioData();
          openPhotoGalleryModal(item);
          renderWorks();
        }
      };
    }

    // Add individual trash delete triggers for every single image
    const deleteImgButtons = contentContainer.querySelectorAll('.delete-img-btn');
    deleteImgButtons.forEach(btn => {
      btn.onclick = async (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-index'));
        if (imgList.length <= 1) {
          alert("갤러리에 최소 한 장의 이미지는 존재해야 합니다.");
          return;
        }
        if (confirm("정말 이 이미지를 갤러리에서 영구히 삭제하시겠습니까?")) {
          const srcToDelete = imgList[idx];
          if (item.images) {
            item.images = item.images.filter(img => img !== srcToDelete);
          }
          if (item.thumbnailUrl === srcToDelete) {
            item.thumbnailUrl = item.images?.[0] || '';
          }
          await savePortfolioData();
          openPhotoGalleryModal(item);
          renderWorks();
        }
      };
    });
  }

  // Handle Close modal actions
  const closeBtn = contentContainer.querySelector('.close-modal-btn');
  if (closeBtn) {
    closeBtn.onclick = () => {
      closeModal(modal);
    };
  }

  showModal(modal);
  lucide.createIcons();

  modal.querySelector('.close-modal').onclick = () => {
    closeModal(modal);
  };
}

// D. LIVE COMMERCE details Case Study overlay
function openCommerceModal(item) {
  const modal = $('#commerce-case-modal');
  if (!modal) return;

  const contentArea = $('#commerce-case-content');
  if (!contentArea) return;

  // Let Admin live-edit commerce details in modal as well with data-field bindings
  contentArea.innerHTML = `
    <div class="space-y-12">
      <!-- Title Banner -->
      <div class="space-y-4">
        <span class="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/5 text-violet-400 font-mono text-[10px] tracking-wider font-extrabold uppercase">Live Case Study</span>
        <h3 data-field="commerce-title-${item.id}" class="text-3xl md:text-5xl font-black text-white leading-tight tracking-tighter">${item.title}</h3>
        <p data-field="commerce-desc-${item.id}" class="text-zinc-400 text-sm md:text-base font-semibold leading-relaxed whitespace-pre-line">${item.description}</p>
      </div>

      <!-- Visual grid overview -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="aspect-video rounded-xl bg-slate-900 border border-white/5 overflow-hidden relative group">
          <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=600" class="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" referrerpolicy="no-referrer">
          <div class="absolute bottom-4 left-4 font-mono text-[9px] font-bold text-violet-400">01 / LIVE BROADCAST</div>
        </div>
        <div class="aspect-video rounded-xl bg-slate-900 border border-white/5 overflow-hidden relative group">
          <img src="https://images.unsplash.com/photo-1460881680858-30d872d5b530?q=80&w=600" class="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" referrerpolicy="no-referrer">
          <div class="absolute bottom-4 left-4 font-mono text-[9px] font-bold text-violet-400">02 / SWITCHER & SIGNAL</div>
        </div>
        <div class="aspect-video rounded-xl bg-slate-900 border border-white/5 overflow-hidden relative group">
          <img src="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=600" class="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" referrerpolicy="no-referrer">
          <div class="absolute bottom-4 left-4 font-mono text-[9px] font-bold text-violet-400">03 / LIVE SOUND</div>
        </div>
      </div>

      <!-- Role specs and tech details -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div class="bg-white/5 border border-white/5 rounded-3xl p-8 space-y-6">
           <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center flex-shrink-0">
                <i data-lucide="users" class="w-5 h-5 text-violet-400"></i>
              </div>
              <div>
                <span class="text-[10px] text-zinc-500 font-black tracking-widest block uppercase mb-0.5">Role Details</span>
                <span data-field="commerce-role-${item.id}" class="text-white text-base font-bold">${item.role || "총괄 기획 및 기술 감독"}</span>
              </div>
           </div>
           <p class="text-zinc-400 text-sm leading-relaxed whitespace-pre-line">라이브 송출 및 구도 설계 총괄 담당</p>
        </div>

        <div class="bg-white/5 border border-white/5 rounded-3xl p-8 space-y-6">
           <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center flex-shrink-0">
                <i data-lucide="activity" class="w-5 h-5 text-violet-400"></i>
              </div>
              <div>
                <span class="text-[10px] text-zinc-500 font-black tracking-widest block uppercase mb-0.5">Specifications</span>
                <span class="text-white text-base font-bold">방송 솔루션 사양</span>
              </div>
           </div>
           <ul class="text-zinc-400 text-sm leading-relaxed space-y-2 font-semibold">
             <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-violet-500"></span> 1080p 60fps 무중단 고선명 라이브 스트리밍</li>
             <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-violet-500"></span> 4채널 멀티캠 스위칭 및 실시간 자막 그래픽 오버레이</li>
             <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-violet-500"></span> 듀얼 오디오 임베더 및 무선 리시버 연동 오디오 보정</li>
           </ul>
        </div>
      </div>
    </div>
  `;

  // Apply typography binding
  bindTextField(`commerce-title-${item.id}`, item.title);
  bindTextField(`commerce-desc-${item.id}`, item.description);
  bindTextField(`commerce-role-${item.id}`, item.role || "총괄 기획 및 기술 감독");

  showModal(modal);
  lucide.createIcons();

  modal.querySelector('.close-modal').onclick = () => {
    closeModal(modal);
  };
}

// E. Admin Item Creation & Edition form modal
function openItemFormModal(itemToEdit = null) {
  const modal = $('#item-form-modal');
  if (!modal) return;

  const formTitle = $('#item-form-title');
  const inputId = $('#form-item-id');
  const inputTitle = $('#form-item-title');
  const inputCategory = $('#form-item-category');
  const inputGroup = $('#form-item-group');
  const inputDesc = $('#form-item-desc');
  const inputVideoUrl = $('#form-item-video-url');
  const inputRole = $('#form-item-role');
  const inputOrder = $('#form-item-order');
  const saveBtn = $('#form-item-save');

  if (itemToEdit) {
    formTitle.textContent = "작품 정보 수정 (Edit Item)";
    inputId.value = itemToEdit.id;
    inputTitle.value = itemToEdit.title || '';
    inputCategory.value = itemToEdit.category || 'SONY';
    inputGroup.value = itemToEdit.group || '';
    inputDesc.value = itemToEdit.description || '';
    inputVideoUrl.value = itemToEdit.videoUrl || '';
    inputRole.value = itemToEdit.role || '';
    inputOrder.value = itemToEdit.order !== undefined ? itemToEdit.order : 0;
  } else {
    formTitle.textContent = "새 작품 등록 (Add Item)";
    inputId.value = '';
    inputTitle.value = '';
    inputCategory.value = 'SONY';
    inputGroup.value = '';
    inputDesc.value = '';
    inputVideoUrl.value = '';
    inputRole.value = '';
    inputOrder.value = portfolioData.items.length;
  }

  showModal(modal);

  saveBtn.onclick = async () => {
    const id = inputId.value;
    const itemData = {
      id: id || "item_" + Date.now(),
      title: inputTitle.value.trim(),
      category: inputCategory.value.trim().toUpperCase(),
      group: inputGroup.value.trim() || undefined,
      description: inputDesc.value.trim(),
      videoUrl: inputVideoUrl.value.trim(),
      role: inputRole.value.trim(),
      order: parseInt(inputOrder.value) || 0
    };

    if (!itemData.title) {
      alert("작품 제목을 입력해 주세요.");
      return;
    }

    if (id) {
      // Edit
      const origItem = portfolioData.items.find(i => i.id === id);
      portfolioData.items = portfolioData.items.map(i => i.id === id ? { ...origItem, ...itemData } : i);
    } else {
      // Add
      itemData.thumbnailUrl = "";
      itemData.images = [];
      portfolioData.items.push(itemData);
    }

    // Save locally first for instantaneous feedback and closing
    localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
    closeModal(modal);
    render();
    alert("정보 저장이 완료되었습니다.");

    // Trigger Firestore update asynchronously in the background
    savePortfolioData();
  };

  modal.querySelectorAll('.close-modal').forEach(btn => {
    btn.onclick = () => {
      closeModal(modal);
    };
  });
}

// F. Admin CMS Floating controller dashboard
function toggleAdminDashboard() {
  const panel = $('#admin-floating-dashboard');
  if (!panel) return;

  if (panel.classList.contains('hidden')) {
    panel.classList.remove('hidden');
    // Populate backup copy textarea
    const backupText = $('#admin-backup-json');
    if (backupText) {
      backupText.value = JSON.stringify(portfolioData, null, 2);
    }
  } else {
    panel.classList.add('hidden');
  }
}
window.toggleAdminDashboard = toggleAdminDashboard;

// G. Compile and Download Static Deployable index.html file with baked data and automatically hidden administrative features
async function exportStaticHTML() {
  try {
    // 0. Fetch index.html template and raw resources for embedding
    const [htmlResponse, scriptResponse, styleResponse] = await Promise.all([
      fetch('./index.html'),
      fetch('./script.js'),
      fetch('./style.css')
    ]);
    if (!htmlResponse.ok) throw new Error("Could not load index.html source template file");
    if (!scriptResponse.ok) throw new Error("Could not load script.js for embedding");
    if (!styleResponse.ok) throw new Error("Could not load style.css for embedding");

    const htmlText = await htmlResponse.text();
    const scriptText = await scriptResponse.text();
    const styleText = await styleResponse.text();

    // Parse the index.html using DOMParser to physically write values and strip admin tags
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlText, 'text/html');

    // 1. Physically Bake all edited text values and styles directly into their elements
    doc.querySelectorAll('[data-field]').forEach(el => {
      const key = el.getAttribute('data-field');
      if (portfolioData.textStyles && portfolioData.textStyles[key]) {
        const styleObj = portfolioData.textStyles[key];
        let text = styleObj.text || '';
        
        // Globally replace any occurrences of 'New Video' or 'NEW VIDEO' with 'Utre' as requested
        text = text.replace(/new video/gi, 'Utre');
        
        el.textContent = text;
        
        // Add classes matching style parameters statically so the layout is perfectly preserved without JS
        if (styleObj.fontSize) el.className = el.className.replace(/text-[a-z0-9]+/g, '') + ' ' + styleObj.fontSize;
        if (styleObj.tracking) el.className = el.className.replace(/tracking-[a-z0-9\[\]\-]+/g, '') + ' ' + styleObj.tracking;
        if (styleObj.align) el.className = el.className.replace(/text-(left|center|right|justify)/g, '') + ' ' + styleObj.align;
        if (styleObj.fontWeight) el.className = el.className.replace(/font-(normal|medium|semibold|bold|extrabold|black)/g, '') + ' ' + styleObj.fontWeight;
        if (styleObj.fontStyle) el.className = el.className.replace(/(not-)?italic/g, '') + ' ' + styleObj.fontStyle;
        if (styleObj.color) el.className = el.className.replace(/text-[a-z0-9\-]+\/[0-9]+/g, '').replace(/text-[a-z0-9\-]+/g, '') + ' ' + styleObj.color;
      }
    });

    // 2. Security & Interviewer Presentation Mode: Physically remove administrative items from the DOM
    const adminIdsToRemove = [
      '#admin-top-bar',
      '#admin-floating-dashboard',
      '#open-login-btn',
      '#add-item-action-btn',
      '#add-exp-action-btn',
      '#photo-gallery-admin-area'
    ];
    adminIdsToRemove.forEach(selector => {
      const el = doc.querySelector(selector);
      if (el) el.remove();
    });

    // Also remove all edit pencil/pencil buttons and uploader inputs
    doc.querySelectorAll('.field-edit-btn, .edit-category-title-btn, .edit-item-btn, .delete-item-btn, .edit-exp-btn, .delete-exp-btn, .cover-upload-input, .thumb-upload-input, label[class*="cover-upload-input"], label[class*="thumb-upload-input"]').forEach(el => {
      el.remove();
    });

    // 3. Replace script and stylesheet references with fully inlined self-contained tags for 100% offline standalone execution
    const oldScript = doc.querySelector('script[src="./script.js"]');
    if (oldScript) {
      const inlineScript = doc.createElement('script');
      // Do not set type = 'module' to allow local double-click file:// execution without CORS blocks
      inlineScript.textContent = scriptText;
      oldScript.parentNode.replaceChild(inlineScript, oldScript);
    }

    const oldStyleLink = doc.querySelector('link[href="./style.css"]');
    if (oldStyleLink) {
      const inlineStyle = doc.createElement('style');
      inlineStyle.textContent = styleText;
      oldStyleLink.parentNode.replaceChild(inlineStyle, oldStyleLink);
    }

    // 4. Inject baked data payload and styling to enforce absolute security & layout integrity
    const dataStr = JSON.stringify(portfolioData);
    const injection = `
    <script>
      // Baked-in customized data payload for pure static standalone Netlify hosting
      window.PORTFOLIO_EXPORTED_DATA = ${dataStr};
    </script>
    <style>
      /* Enforce security and interviewer presentation mode */
      #admin-top-bar, 
      #admin-floating-dashboard, 
      #open-login-btn, 
      #add-item-action-btn, 
      #add-exp-action-btn, 
      .field-edit-btn, 
      .edit-category-title-btn, 
      .edit-item-btn, 
      .delete-item-btn,
      .edit-exp-btn,
      .delete-exp-btn,
      #photo-gallery-admin-area {
        display: none !important;
        opacity: 0 !important;
        pointer-events: none !important;
        visibility: hidden !important;
        height: 0 !important;
        width: 0 !important;
        padding: 0 !important;
        margin: 0 !important;
        border: none !important;
      }
    </style>
    `;

    // Append injection right inside the head element
    const container = doc.createElement('div');
    container.innerHTML = injection.trim();
    Array.from(container.childNodes).forEach(node => {
      doc.head.appendChild(node);
    });

    // Serialize back to HTML string
    const finalHtml = '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;

    // Create a Blob file download
    const blob = new Blob([finalHtml], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'index.html');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    alert("최종 배포용 index.html 파일이 성공적으로 생성되어 다운로드되었습니다!\n\n다운로드된 이 단일 파일은 자바스크립트(script.js)와 스타일시트(style.css) 및 현재까지의 모든 편집 데이터가 완벽하게 내장된 '100% 자가완비형(Self-Contained) 단일 HTML 파일'입니다.\n\n이 단일 파일을 그대로 Netlify에 드래그앤드롭하여 업로드하거나 더블클릭하여 여시면, 별도의 서버/데이터베이스 연결 없이도 본인이 디자인한 텍스트·자간·행간·폰트크기 및 전체 포트폴리오 섹션이 타인(면접관, 모바일 등)에게 오차율 0%로 완벽하게 보여집니다!");
  } catch (err) {
    console.error("HTML Static Compilation Export failed:", err);
    alert("배포용 HTML 파일 생성 실패: " + err.message);
  }
}

// ==========================================
// 5. Authentication & Login actions
// ==========================================
function setupAuth() {
  const loginOverlay = $('#login-overlay');
  const openLoginBtn = $('#open-login-btn');
  const closeLoginBtn = $('#close-login-btn');
  const loginForm = $('#login-form');
  const passwordInput = $('#login-password-input');
  const errorText = $('#login-error-text');
  
  if (!loginOverlay || !loginForm) return;

  // Header login button
  if (openLoginBtn) {
    openLoginBtn.onclick = () => {
      loginOverlay.classList.remove('hidden');
      loginOverlay.classList.add('flex');
      passwordInput.focus();
    };
  }

  if (closeLoginBtn) {
    closeLoginBtn.onclick = () => {
      loginOverlay.classList.add('hidden');
      loginOverlay.classList.remove('flex');
      errorText.classList.add('hidden');
      passwordInput.value = '';
    };
  }

  loginForm.onsubmit = (e) => {
    e.preventDefault();
    const pw = passwordInput.value.trim();
    if (pw === ADMIN_PASSWORD) {
      // Login Success
      isAdmin = true;
      loginOverlay.classList.add('hidden');
      loginOverlay.classList.remove('flex');
      passwordInput.value = '';
      errorText.classList.add('hidden');
      
      // Update top bar layout and trigger dynamic render
      $('#admin-top-bar').classList.remove('hidden');
      $('#admin-top-bar').classList.add('flex');
      $('nav').style.top = '3.5rem';
      
      // Show add item trigger button next to sections
      $('#add-item-action-btn').classList.remove('hidden');
      $('#add-exp-action-btn').classList.remove('hidden');
      
      render();
    } else {
      errorText.classList.remove('hidden');
    }
  };

  // Admin Top Bar Buttons handlers
  $('#logout-btn').onclick = () => {
    isAdmin = false;
    $('#admin-top-bar').classList.remove('flex');
    $('#admin-top-bar').classList.add('hidden');
    $('nav').style.top = '0';
    $('#add-item-action-btn').classList.add('hidden');
    $('#add-exp-action-btn').classList.add('hidden');
    $('#admin-floating-dashboard').classList.add('hidden');
    render();
  };

  $('#open-cms-dashboard-btn').onclick = () => {
    toggleAdminDashboard();
  };

  // Register HTML Export compilation button event
  const exportBtn = $('#export-html-btn');
  if (exportBtn) {
    exportBtn.onclick = () => {
      exportStaticHTML();
    };
  }
}

// Set up Admin CMS operations
function setupCMSControls() {
  // Add item action
  $('#add-item-action-btn').onclick = () => {
    openItemFormModal();
  };

  // Add experience action
  $('#add-exp-action-btn').onclick = () => {
    const title = prompt("새로운 경험 제목을 입력해 주세요 (예: 장비 경험):");
    if (!title) return;
    const period = prompt("경험 기간/구분을 입력해 주세요 (예: Camera 또는 2024-2025):");
    const desc = prompt("경험 상세 설명을 입력해 주세요 (- SONY BURANO 등):");
    
    if (!portfolioData.experiences) portfolioData.experiences = [];
    portfolioData.experiences.push({
      id: "exp_" + Date.now(),
      period: period || "Experience",
      title: title,
      description: desc || ""
    });
    
    savePortfolioData().then(() => {
      render();
    });
  };

  // Backup copies tool
  const copyBtn = $('#copy-backup-btn');
  const backupText = $('#admin-backup-json');
  if (copyBtn && backupText) {
    copyBtn.onclick = () => {
      backupText.select();
      document.execCommand('copy');
      copyBtn.textContent = "COPIED TO CLIPBOARD!";
      setTimeout(() => copyBtn.textContent = "COPY TO CLIPBOARD", 1500);
    };
  }

  const importBtn = $('#import-backup-btn');
  if (importBtn && backupText) {
    importBtn.onclick = async () => {
      try {
        const raw = JSON.parse(backupText.value);
        if (raw && raw.name && raw.items) {
          if (confirm("정말 이 백업본으로 포트폴리오 데이터를 완전히 덮어쓰시겠습니까?")) {
            portfolioData = raw;
            await savePortfolioData();
            render();
            alert("백업본이 정상적으로 적용되었습니다.");
            toggleAdminDashboard();
          }
        } else {
          alert("데이터 구조가 올바르지 않습니다. 'name'과 'items' 필드는 필수적입니다.");
        }
      } catch (e) {
        alert("JSON 파싱 에러: " + e.message);
      }
    };
  }
}

// Set up Precision Formatting Selector Modal event handlers once
function setupRichEditorEvents() {
  const modal = $('#rich-style-editor-modal');
  if (!modal) return;

  // Font family click handlers
  $$('#editor-font-family button').forEach(btn => {
    btn.onclick = () => {
      selectedFontFamily = btn.getAttribute('data-val');
      updateButtonStates();
    };
  });

  // Font size click handlers
  $$('#editor-font-size button').forEach(btn => {
    btn.onclick = () => {
      selectedFontSize = btn.getAttribute('data-val');
      updateButtonStates();
    };
  });

  // Font weight click handlers
  $$('#editor-font-weight button').forEach(btn => {
    btn.onclick = () => {
      selectedFontWeight = btn.getAttribute('data-val');
      updateButtonStates();
    };
  });

  // Alignment click handlers
  $$('#editor-align button').forEach(btn => {
    btn.onclick = () => {
      selectedAlign = btn.getAttribute('data-val');
      updateButtonStates();
    };
  });

  // Save changes callback
  $('#editor-save-btn').onclick = async () => {
    const val = $('#editor-text-content').value;
    if (!portfolioData.textStyles) portfolioData.textStyles = {};
    
    // Save typography data for the element
    portfolioData.textStyles[activeEditorKey] = {
      text: val,
      fontFamily: selectedFontFamily,
      fontSize: selectedFontSize,
      fontWeight: selectedFontWeight,
      align: selectedAlign,
      letterSpacing: $('#editor-letter-spacing').value,
      lineHeight: $('#editor-line-height').value,
      textColor: $('#editor-text-color').value
    };

    // Synchronize content to database primary fields
    if (activeEditorKey === 'aboutName') portfolioData.name = val;
    else if (activeEditorKey === 'aboutRole') portfolioData.role = val;
    else if (activeEditorKey === 'aboutHeadline') portfolioData.aboutHeadline = val;
    else if (activeEditorKey === 'aboutDescription') portfolioData.about = val;
    else if (activeEditorKey === 'aboutGoal') portfolioData.goal = val;
    else if (activeEditorKey === 'footerCopyright') portfolioData.footerCopyright = val;
    else if (activeEditorKey === 'footerPortfolioText') portfolioData.footerPortfolioText = val;
    else if (activeEditorKey === 'worksHeader') {
      if (!portfolioData.sectionTitles) portfolioData.sectionTitles = {};
      portfolioData.sectionTitles.works = val;
    } else if (activeEditorKey === 'experienceHeader') {
      if (!portfolioData.sectionTitles) portfolioData.sectionTitles = {};
      portfolioData.sectionTitles.experience = val;
    } else if (activeEditorKey === 'contactHeadline') {
      if (!portfolioData.sectionTitles) portfolioData.sectionTitles = {};
      portfolioData.sectionTitles.contactHeadline = val;
    } else if (activeEditorKey === 'contactEmail') {
      if (!portfolioData.contact) portfolioData.contact = {};
      portfolioData.contact.email = val;
    } else if (activeEditorKey === 'contactPhone') {
      if (!portfolioData.contact) portfolioData.contact = {};
      portfolioData.contact.phone = val;
    }

    // Check if editing a dynamic experience timeline node
    if (activeEditorKey.startsWith('exp-')) {
      const parts = activeEditorKey.split('-');
      const fieldType = parts[1]; // period, title, desc
      const id = parts.slice(2).join('-');
      const exp = portfolioData.experiences.find(e => e.id === id);
      if (exp) {
        if (fieldType === 'period') exp.period = val;
        else if (fieldType === 'title') exp.title = val;
        else if (fieldType === 'desc') exp.description = val;
      }
    }

    // Check if editing dynamic category titles
    if (activeEditorKey.startsWith('cat-title-')) {
      const cat = activeEditorKey.replace('cat-title-', '');
      if (!portfolioData.categoryTitles) portfolioData.categoryTitles = {};
      portfolioData.categoryTitles[cat] = val;
    }

    // Check if editing a dynamic collection/photo item
    if (activeEditorKey.startsWith('item-title-') || activeEditorKey.startsWith('item-role-') || activeEditorKey.startsWith('item-desc-') ||
        activeEditorKey.startsWith('commerce-title-') || activeEditorKey.startsWith('commerce-desc-') || activeEditorKey.startsWith('commerce-role-') ||
        activeEditorKey.startsWith('group-title-')) {
      const parts = activeEditorKey.split('-');
      const fieldType = parts[1]; // title, role, desc
      const id = parts.slice(2).join('-');
      
      if (activeEditorKey.startsWith('group-title-')) {
        const groupName = activeEditorKey.replace('group-title-', '');
        if (!portfolioData.groupTitles) portfolioData.groupTitles = {};
        portfolioData.groupTitles[groupName] = val;
      } else {
        const item = portfolioData.items.find(i => i.id === id);
        if (item) {
          if (fieldType === 'title') item.title = val;
          else if (fieldType === 'role') item.role = val;
          else if (fieldType === 'desc') item.description = val;
        }
      }
    }

    // Save locally first for instantaneous feedback and closing
    localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
    closeModal(modal);
    render();

    // Trigger Firestore update asynchronously in the background
    savePortfolioData();

    // Instant modal reload to show changes instantly when style is modified
    const activePhotoModal = $('#photo-gallery-modal');
    if (activePhotoModal && !activePhotoModal.classList.contains('hidden')) {
      const parts = activeEditorKey.split('-');
      const id = parts.slice(2).join('-');
      const item = portfolioData.items.find(i => i.id === id);
      if (item) openPhotoGalleryModal(item);
    }
    const activeCommerceModal = $('#commerce-case-modal');
    if (activeCommerceModal && !activeCommerceModal.classList.contains('hidden')) {
      const parts = activeEditorKey.split('-');
      const id = parts.slice(2).join('-');
      const item = portfolioData.items.find(i => i.id === id);
      if (item) openCommerceModal(item);
    }
  };
}

// ==========================================
// 6. Application bootstrapping entry
// ==========================================
window.addEventListener('DOMContentLoaded', async () => {
  // Smooth backdrop scrolling spying
  window.addEventListener('scroll', () => {
    const isScrolled = window.scrollY > 50;
    const nav = $('nav');
    if (nav) {
      if (isScrolled) {
        nav.classList.add('bg-[#050507]/60', 'backdrop-blur-2xl', 'border-b', 'border-white/5');
        nav.classList.remove('bg-transparent');
      } else {
        nav.classList.remove('bg-[#050507]/60', 'backdrop-blur-2xl', 'border-b', 'border-white/5');
        nav.classList.add('bg-transparent');
      }
    }
    
    // Back to top indicator
    const topBtn = $('#back-to-top-btn');
    if (topBtn) {
      if (window.scrollY > 150) {
        topBtn.classList.remove('opacity-0', 'pointer-events-none');
        topBtn.classList.add('opacity-100');
      } else {
        topBtn.classList.add('opacity-0', 'pointer-events-none');
        topBtn.classList.remove('opacity-100');
      }
    }
  });

  // Back to top scrolling
  const backToTop = $('#back-to-top-btn');
  if (backToTop) {
    backToTop.onclick = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  }

  // Set up Firebase connections
  await initFirebase();
  
  // Load dynamic data sets
  await loadPortfolioData();
  
  // Set up system triggers & formatting events
  setupAuth();
  setupCMSControls();
  setupRichEditorEvents();

  // Initial render lifecycle trigger
  render();
});
