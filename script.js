const translations = {
  zh: {
    brand: "王睿瑜",
    navAbout: "關於",
    navWork: "事蹟",
    navContact: "聯絡",
    themeDark: "深色",
    themeLight: "淺色",
    eyebrow: "數位產品設計師 / 前端創作者",
    heroTitle: "把複雜想法，做成一眼就想靠近的體驗。",
    heroText: "我是王睿瑜，喜歡吃美食、旅遊與打籃球。曾經讀過中醫系，即將攻讀牙醫系，希望把醫療背景轉化成能改善照護體驗的智慧系統。",
    heroCta: "交換名片",
    heroAlt: "看我的事蹟",
    statOneValue: "42",
    statOneLabel: "個互動原型",
    statTwoValue: "8.9",
    statTwoLabel: "秒內理解故事",
    stripOneTitle: "興趣",
    stripOneText: "吃美食、旅遊、打籃球",
    stripTwoTitle: "座右銘",
    stripTwoText: "速度要快，但感受要慢慢調。",
    stripThreeTitle: "目前狀態",
    stripThreeText: "正在朝智慧醫療長趙系統前進。",
    aboutEyebrow: "About",
    aboutTitle: "關於我",
    aboutText: "王睿瑜具備醫療跨領域視角，曾經讀過中醫系，理解傳統醫學的思維與照護脈絡；即將攻讀牙醫系，期待把臨床觀察、科技工具與人本服務連結起來。",
    profileTitle: "核心優勢",
    profileText: "曾經讀過中醫系，擁有中醫背景與跨領域結合能力，也累積多年家教經驗，熟悉國中、高中課綱，並能協助會考、學測與分科測驗準備。",
    toolTitle: "專長",
    toolText: "喜歡做輕黏土捏塑，擅長把觀察到的人物表情、食物造型與生活小物，轉化成細緻又有溫度的立體作品。",
    missionTitle: "未來目標",
    missionText: "打造智慧醫療長趙系統，讓照護資料、醫療專業與個人化服務能更有效地串接在一起。",
    workEyebrow: "Milestones",
    workTitle: "事蹟與亮點",
    mOneTitle: "城市聲紋互動展",
    mOneText: "把捷運、雨聲與夜市叫賣轉換成即時粒子視覺，獲得「最佳沉浸式資料敘事」虛構獎。",
    mTwoTitle: "零摩擦報名系統",
    mTwoText: "為一場千人設計年會重做報名流程，將完成率從 61% 提升到 93%。",
    mThreeTitle: "個人品牌實驗室",
    mThreeText: "每週發表一個迷你互動作品，累積 52 件微型介面實驗與 18 篇設計筆記。",
    metricOne: "杯企劃期咖啡",
    metricTwo: "次公開分享",
    metricThree: "個微互動影格",
    contactEyebrow: "Contact",
    contactTitle: "一起做點漂亮又有效的東西。",
    contactText: "歡迎聊網站、互動設計、產品敘事、講座合作，或只是交換一份很有個性的電子名片。",
    footer: "© 2026 王睿瑜。這是一張用個人設定打造的互動電子名片。"
  },
  en: {
    brand: "Rui-Yu Wang",
    navAbout: "About",
    navWork: "Milestones",
    navContact: "Contact",
    themeDark: "Dark",
    themeLight: "Light",
    eyebrow: "Digital Product Designer / Frontend Maker",
    heroTitle: "Turning complex ideas into experiences people want to touch.",
    heroText: "I am Rui-Yu Wang. I enjoy food, travel, and basketball. With previous training in Chinese medicine and an upcoming path in dentistry, I want to turn medical insight into smarter care experiences.",
    heroCta: "Exchange Card",
    heroAlt: "View Highlights",
    statOneValue: "42",
    statOneLabel: "interactive prototypes",
    statTwoValue: "8.9",
    statTwoLabel: "seconds to get the story",
    stripOneTitle: "Interests",
    stripOneText: "Food, travel, and basketball",
    stripTwoTitle: "Motto",
    stripTwoText: "Move fast, tune the feeling slowly.",
    stripThreeTitle: "Now",
    stripThreeText: "Moving toward an intelligent healthcare long-term care system.",
    aboutEyebrow: "About",
    aboutTitle: "About Me",
    aboutText: "Rui-Yu Wang brings an interdisciplinary medical perspective. He previously studied Chinese medicine, understands holistic care frameworks, and is preparing to study dentistry while connecting clinical observation, technology, and human-centered service.",
    profileTitle: "Strength",
    profileText: "A Chinese medicine background provides cross-disciplinary thinking, while years of tutoring experience include familiarity with junior and senior high school curricula, Comprehensive Assessment preparation, GSAT preparation, and Advanced Subjects Test preparation.",
    toolTitle: "Specialty",
    toolText: "Rui-Yu enjoys lightweight clay sculpting, turning observed facial expressions, food shapes, and everyday objects into detailed handmade pieces with warmth.",
    missionTitle: "Future Goal",
    missionText: "To build an intelligent healthcare long-term care system that connects care data, medical expertise, and personalized service more effectively.",
    workEyebrow: "Milestones",
    workTitle: "Highlights",
    mOneTitle: "Urban Soundprint Installation",
    mOneText: "Translated metro ambience, rain, and market calls into real-time particles, winning a fictional award for immersive data storytelling.",
    mTwoTitle: "Frictionless Signup System",
    mTwoText: "Redesigned registration for a thousand-person design conference and raised completion from 61% to 93%.",
    mThreeTitle: "Personal Brand Lab",
    mThreeText: "Published one tiny interaction every week, collecting 52 interface experiments and 18 design notes.",
    metricOne: "planning coffees",
    metricTwo: "public talks",
    metricThree: "micro-interaction frames",
    contactEyebrow: "Contact",
    contactTitle: "Let us make something beautiful and useful.",
    contactText: "Open to websites, interaction design, product storytelling, talks, or simply trading a memorable digital name card.",
    footer: "© 2026 Rui-Yu Wang. This interactive digital card is built from personal profile details."
  }
};

const root = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const langToggle = document.querySelector("#langToggle");
const counters = document.querySelectorAll(".counter");
let currentLang = "zh";

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[lang][key]) node.textContent = translations[lang][key];
  });
  langToggle.textContent = lang === "zh" ? "EN" : "繁";
  updateThemeLabel();

  if (window.gsap) {
    gsap.fromTo("[data-i18n]", { y: 8, opacity: 0.45 }, {
      y: 0,
      opacity: 1,
      duration: 0.35,
      stagger: 0.006,
      ease: "power2.out"
    });
  }
}

function updateThemeLabel() {
  const isDark = root.dataset.theme === "dark";
  const label = themeToggle.querySelector("[data-i18n]");
  label.dataset.i18n = isDark ? "themeDark" : "themeLight";
  label.textContent = translations[currentLang][label.dataset.i18n];
}

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("yc-theme", theme);
  updateThemeLabel();
}

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

langToggle.addEventListener("click", () => {
  setLanguage(currentLang === "zh" ? "en" : "zh");
});

const savedTheme = localStorage.getItem("yc-theme");
if (savedTheme) setTheme(savedTheme);
setLanguage("zh");

function animateCounters() {
  counters.forEach((counter) => {
    const target = Number(counter.dataset.target);
    const state = { value: 0 };

    if (window.gsap && window.ScrollTrigger) {
      gsap.to(state, {
        value: target,
        duration: 1.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: counter,
          start: "top 82%",
          once: true
        },
        onUpdate: () => {
          counter.textContent = Math.round(state.value).toLocaleString();
        }
      });
    } else {
      counter.textContent = target.toLocaleString();
    }
  });
}

function initMotion() {
  if (!window.gsap) {
    document.querySelectorAll(".reveal").forEach((node) => {
      node.style.opacity = 1;
    });
    animateCounters();
    return;
  }

  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  gsap.set(".reveal", { y: 36, opacity: 0, filter: "blur(14px)" });
  gsap.to(".reveal", {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    duration: 0.9,
    ease: "power3.out",
    stagger: 0.08,
    scrollTrigger: window.ScrollTrigger
      ? { trigger: "body", start: "top 85%", toggleActions: "play none none none" }
      : undefined
  });

  if (window.ScrollTrigger) {
    gsap.utils.toArray(".timeline-card, .glass-panel, .metric").forEach((card, index) => {
      gsap.fromTo(card, {
        x: index % 2 ? 40 : -40,
        rotate: index % 2 ? 1.5 : -1.5
      }, {
        x: 0,
        rotate: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 82%",
          end: "bottom 35%",
          scrub: 0.7
        }
      });
    });

    gsap.to(".device-shell", {
      yPercent: -8,
      rotateY: 8,
      rotateX: -3,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }

  gsap.to(".portrait-orbit", {
    rotate: 360,
    duration: 16,
    repeat: -1,
    ease: "none"
  });

  gsap.to(".signal", {
    scale: 1.7,
    opacity: 0.35,
    duration: 1.1,
    yoyo: true,
    repeat: -1,
    stagger: 0.25,
    ease: "sine.inOut"
  });

  gsap.to(".floating-stat", {
    y: -18,
    duration: 2.8,
    yoyo: true,
    repeat: -1,
    stagger: 0.4,
    ease: "sine.inOut"
  });

  animateCounters();
}

function initCanvas() {
  const canvas = document.querySelector("#aura-canvas");
  const ctx = canvas.getContext("2d");
  const particles = [];
  const pointer = { x: 0.5, y: 0.5 };
  let width = 0;
  let height = 0;
  let rafId;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function makeParticles() {
    particles.length = 0;
    const count = Math.min(90, Math.max(36, Math.floor(width / 18)));
    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.5 + 0.7,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        hue: [198, 310, 104][i % 3]
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = root.dataset.theme === "dark" ? "lighter" : "source-over";

    particles.forEach((p) => {
      const pullX = (pointer.x * width - p.x) * 0.0008;
      const pullY = (pointer.y * height - p.y) * 0.0008;
      p.x += p.vx + pullX;
      p.y += p.vy + pullY;

      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;
      if (p.y < -20) p.y = height + 20;
      if (p.y > height + 20) p.y = -20;

      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 12);
      gradient.addColorStop(0, `hsla(${p.hue}, 95%, 70%, 0.42)`);
      gradient.addColorStop(1, `hsla(${p.hue}, 95%, 70%, 0)`);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 12, 0, Math.PI * 2);
      ctx.fill();
    });

    rafId = requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => {
    resize();
    makeParticles();
  });

  window.addEventListener("pointermove", (event) => {
    pointer.x = event.clientX / width;
    pointer.y = event.clientY / height;
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(rafId);
    else draw();
  });

  resize();
  makeParticles();
  draw();
}

initCanvas();
initMotion();
