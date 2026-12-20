(() => {
  "use strict";

  const translations = {
    "zh-TW": {
      mainNavigation: "主要導覽", language: "語言",
      autoDetect: "自動偵測",
      photoTimelineTitle: "照片時間軸",
      photoNumber: "照片",
      captureTime: "拍攝時間",
      previousPhoto: "上一張照片",
      nextPhoto: "下一張照片",
      clockLabel: "拍攝時間類比時鐘",
      uploadPhoto: "上傳照片",
      imageSize: "圖片大小調整",
      fontControls: "文字大小調整", decreaseFont: "縮小文字", resetFont: "恢復預設文字大小", increaseFont: "放大文字",
      navHome: "首頁", navGallery: "相簿", navStory: "我們的故事", navContact: "聯絡我們",
      viewGallery: "查看婚禮相簿", aboutUs: "關於我們", viewAllPhotos: "查看所有照片",
      photoAlbums: "相片相簿", copyright: "滿載愛與回憶",
      welcomeTitle: "永遠珍惜<br class=\"mobile-break\">的時光",
      welcomeIntro: "在 Industry Beans 與摯愛相伴的特別一天。願您在這裡重溫那些溫暖的時刻。",
      momentTitle: "這一天的片刻",
      galleryTitle: "婚禮相簿", timelineDescription: "依檔案名稱排序，並顯示拍攝時間（時:分）",
      timelineLabel: "操作時間軸以選擇照片", storyTitle: "我們的故事",
      storySubtitle: "相遇、日常，以及攜手走向未來。",
      storyHeading: "在平凡日常中，<br>遇見了最重要的人。",
      storyP1: "有你相伴，日常也閃閃發光。2026 年 10 月 3 日，在 Industry Beans 與家人朋友圍繞下，我們用照片記錄了這份喜悅與感謝。",
      storyP2: "感謝所有一起歡笑、前來祝福的人。願回首時，仍能感受到那一天的溫度。",
      contactTitle: "聯絡我們", contactSubtitle: "感謝您珍惜這些回憶。",
      qrCaption: "掃描 QR Code，留下婚禮祝福。",
      photoIntro: "請選擇以下相片相簿。",
      fullAlbum: "Ling + Liang | Industry Beans - 您的故事相片",
      webAlbum: "Ling + Liang | Industry Beans - 您的故事相片（網頁尺寸）",
      backToGallery: "返回婚禮相簿", menuOpen: "開啟選單", menuClose: "關閉選單",
      noTime: "未記錄時間", galleryNote: "依檔案名稱顯示全部 {count} 張照片。",
      jumpToPhoto: "移至此照片 ↓", previousPhoto: "上一張照片", nextPhoto: "下一張照片",
      selectPhoto: "選擇照片",
      slideshowPlay: "幻燈片播放", slideshowPause: "暫停播放", slideshowResume: "繼續播放",
      slideshowStop: "停止播放", slideshowExit: "結束播放",
      closePhoto: "關閉照片", slideshow: "幻燈片播放", stop: "停止播放", showPhoto: "顯示照片",
      carouselPrevious: "上一張", carouselNext: "下一張", selectSlide: "選擇照片",
      photoAlt: "Ling + Liang 的婚禮照片",
      dateTaken: "拍攝日期", timeTaken: "拍攝時間", locationTaken: "拍攝地點",
      timeUnknown: "拍攝時間未知", locationUnknown: "拍攝地點未知",
      showPhotoInfo: "顯示拍攝資訊", hidePhotoInfo: "隱藏拍攝資訊",
      guestbookTitle: "婚禮祝福留言板", guestbookName: "姓名或暱稱", guestbookMessage: "留下祝福",
      guestbookEmailOptional: "電子郵件（選填）", guestbookEmailInvalid: "請輸入有效的電子郵件地址。",
      guestbookSubmit: "送出留言", guestbookSuccess: "您的祝福已成功寄出，謝謝！", guestbookLoadMore: "載入更多",
      guestbookEmpty: "目前還沒有公開留言。", guestbookInvalid: "請填寫姓名與留言。", guestbookTooLong: "內容超過字數限制。",
      guestbookNameCount: "姓名字數", guestbookMessageCount: "留言字數",
      guestbookSubmitError: "留言寄送失敗，請稍後再試。", guestbookCooldown: "請稍後再送出另一則留言。",
      guestbookLoading: "寄送中…", guestbookAdmin: "管理員審核", guestbookEmail: "管理員電子郵件",
      guestbookPassword: "密碼", guestbookSignIn: "登入審核", guestbookSignOut: "登出",
      guestbookApprove: "核准", guestbookReject: "拒絕", guestbookDelete: "刪除",
      guestbookPending: "等待審核", guestbookApproved: "已核准", guestbookRejected: "已拒絕",
      guestbookNotConfigured: "留言功能設定中，暫時無法送出。"
    },
    en: {
      mainNavigation: "Main navigation", language: "Language",
      autoDetect: "Auto Detect",
      photoTimelineTitle: "Photo Timeline",
      photoNumber: "Photo",
      captureTime: "Capture time",
      previousPhoto: "Previous photo",
      nextPhoto: "Next photo",
      clockLabel: "Analog clock for capture time",
      uploadPhoto: "Upload Photos",
      imageSize: "Image Size",
      fontControls: "Font size", decreaseFont: "Decrease font size", resetFont: "Reset font size", increaseFont: "Increase font size",
      navHome: "Home", navGallery: "Gallery", navStory: "Our Story", navContact: "Contact",
      viewGallery: "View Wedding Gallery", aboutUs: "About Us", viewAllPhotos: "View All Photos",
      photoAlbums: "Photo Albums", copyright: "With love and memories",
      welcomeTitle: "Time to cherish<br class=\"mobile-break\">forever",
      welcomeIntro: "A special day at Industry Beans with the people we love. We hope these warm moments bring you joy.",
      momentTitle: "Moments from the day",
      galleryTitle: "Wedding Gallery", timelineDescription: "Sorted by filename and showing the capture time (HH:MM)",
      timelineLabel: "Use the timeline to select a photo", storyTitle: "Our Story",
      storySubtitle: "How we met, our everyday life, and the future we share.",
      storyHeading: "In the quiet of everyday life,<br>we found the person we cherish most.",
      storyP1: "Everyday life shines when we are together. On 3 October 2026 at Industry Beans, surrounded by family and friends, we captured this joy and gratitude in photographs.",
      storyP2: "Thank you to everyone who laughed and celebrated with us. May these photos always bring back the warmth of that day.",
      contactTitle: "Contact", contactSubtitle: "Thank you for cherishing these memories.",
      qrCaption: "Scan the QR Code and leave a wedding blessing.",
      photoIntro: "Please choose a photo album below.",
      fullAlbum: "Ling + Liang | Industry Beans - Your Story Images",
      webAlbum: "Ling + Liang | Industry Beans - Your Story Images (Web Size)",
      backToGallery: "Back to Wedding Gallery", menuOpen: "Open menu", menuClose: "Close menu",
      noTime: "No time recorded", galleryNote: "Showing all {count} photos by filename.",
      jumpToPhoto: "Jump to this photo ↓", previousPhoto: "Previous photo", nextPhoto: "Next photo",
      selectPhoto: "Select photo",
      slideshowPlay: "Slideshow", slideshowPause: "Pause", slideshowResume: "Resume",
      slideshowStop: "Stop", slideshowExit: "Exit Slideshow",
      closePhoto: "Close Photo", slideshow: "Slideshow", stop: "Stop", showPhoto: "View photo",
      carouselPrevious: "Previous", carouselNext: "Next", selectSlide: "Select photo",
      photoAlt: "Ling + Liang wedding photo",
      dateTaken: "Date Taken", timeTaken: "Time Taken", locationTaken: "Location",
      timeUnknown: "Time Unknown", locationUnknown: "Location Unknown",
      showPhotoInfo: "Show Photo Info", hidePhotoInfo: "Hide Photo Info",
      guestbookTitle: "Wedding Guestbook", guestbookName: "Name or Nickname", guestbookMessage: "Leave Your Wishes",
      guestbookEmailOptional: "Email (optional)", guestbookEmailInvalid: "Please enter a valid email address.",
      guestbookSubmit: "Submit Message", guestbookSuccess: "Your message has been sent successfully. Thank you!", guestbookLoadMore: "Load More",
      guestbookEmpty: "No approved messages yet.", guestbookInvalid: "Please enter a name and message.", guestbookTooLong: "Content exceeds the character limit.",
      guestbookNameCount: "Name characters", guestbookMessageCount: "Message characters",
      guestbookSubmitError: "Failed to send your message. Please try again later.", guestbookCooldown: "Please wait before submitting another message.",
      guestbookLoading: "Sending…", guestbookAdmin: "Admin Moderation", guestbookEmail: "Admin Email",
      guestbookPassword: "Password", guestbookSignIn: "Sign In", guestbookSignOut: "Sign Out",
      guestbookApprove: "Approve", guestbookReject: "Reject", guestbookDelete: "Delete",
      guestbookPending: "Pending", guestbookApproved: "Approved", guestbookRejected: "Rejected",
      guestbookNotConfigured: "Guestbook setup is in progress. Submissions are temporarily unavailable."
    },
    ja: {
      mainNavigation: "メインナビゲーション", language: "言語",
      autoDetect: "自動検出",
      photoTimelineTitle: "フォトタイムライン",
      photoNumber: "写真",
      captureTime: "撮影時刻",
      previousPhoto: "前の写真",
      nextPhoto: "次の写真",
      clockLabel: "撮影時刻のアナログ時計",
      uploadPhoto: "写真をアップロード",
      imageSize: "画像サイズ調整",
      fontControls: "文字サイズ調整", decreaseFont: "文字を縮小", resetFont: "文字サイズを既定に戻す", increaseFont: "文字を拡大",
      navHome: "ホーム", navGallery: "ギャラリー", navStory: "私たちのストーリー", navContact: "お問い合わせ",
      viewGallery: "ウェディングギャラリーを見る", aboutUs: "私たちについて", viewAllPhotos: "すべての写真を見る",
      photoAlbums: "相片相簿・Photo Albums・写真アルバム", copyright: "愛と思い出を込めて",
      welcomeTitle: "ずっと<br class=\"mobile-break\">大切にしたい時間",
      welcomeIntro: "Industry Beansで、大切な人たちと迎えた特別な日。心温まる瞬間を、ここでご覧いただけますように。",
      momentTitle: "この日のひとコマ",
      galleryTitle: "ウェディングギャラリー", timelineDescription: "ファイル名順に並び、撮影時刻（時:分）を表示",
      timelineLabel: "タイムラインを操作して写真を選択", storyTitle: "私たちのストーリー",
      storySubtitle: "出会いと日々、そして二人で歩むこれから。",
      storyHeading: "ささやかな日々の中で、<br>いちばん大切な人に出会えた。",
      storyP1: "そばにいる人がいるだけで、日常は輝きます。2026年10月3日、Industry Beansで大切な家族と友人に囲まれ、この喜びと感謝をたくさんの写真に残しました。",
      storyP2: "一緒に笑い、祝福してくれたすべての人に感謝します。いつ振り返っても、その日の温かさを感じられる写真でありますように。",
      contactTitle: "お問い合わせ", contactSubtitle: "思い出を大切にしていただきありがとうございます。",
      qrCaption: "QRコードをスキャンして、ウェディングメッセージを残してください。",
      photoIntro: "以下から相片アルバムを選択してください。",
      fullAlbum: "Ling + Liang | Industry Beans - あなたのストーリー写真",
      webAlbum: "Ling + Liang | Industry Beans - あなたのストーリー写真（ウェブサイズ）",
      backToGallery: "ウェディングギャラリーへ戻る", menuOpen: "メニューを開く", menuClose: "メニューを閉じる",
      noTime: "記録なし", galleryNote: "全{count}枚の写真をファイル名順に表示しています。",
      jumpToPhoto: "この写真へ移動 ↓", previousPhoto: "前の写真", nextPhoto: "次の写真",
      selectPhoto: "写真を選択",
      slideshowPlay: "スライドショー", slideshowPause: "一時停止", slideshowResume: "再生を再開",
      slideshowStop: "再生を停止", slideshowExit: "スライドショーを終了",
      closePhoto: "写真を閉じる", slideshow: "スライドショー", stop: "停止", showPhoto: "写真を表示",
      carouselPrevious: "前の写真", carouselNext: "次の写真", selectSlide: "写真を選択",
      photoAlt: "LingとLiangのウェディングフォト",
      dateTaken: "撮影日", timeTaken: "撮影時刻", locationTaken: "撮影場所",
      timeUnknown: "撮影時刻不明", locationUnknown: "撮影場所不明",
      showPhotoInfo: "撮影情報を表示", hidePhotoInfo: "撮影情報を隠す",
      guestbookTitle: "ウェディングメッセージ", guestbookName: "お名前・ニックネーム", guestbookMessage: "お祝いのメッセージ",
      guestbookEmailOptional: "メールアドレス（任意）", guestbookEmailInvalid: "有効なメールアドレスを入力してください。",
      guestbookSubmit: "メッセージを送信", guestbookSuccess: "メッセージを送信しました。ありがとうございます！", guestbookLoadMore: "もっと見る",
      guestbookEmpty: "公開中のメッセージはまだありません。", guestbookInvalid: "お名前とメッセージを入力してください。", guestbookTooLong: "文字数制限を超えています。",
      guestbookNameCount: "名前の文字数", guestbookMessageCount: "メッセージの文字数",
      guestbookSubmitError: "送信に失敗しました。後でもう一度お試しください。", guestbookCooldown: "次のメッセージを送信するまでお待ちください。",
      guestbookLoading: "送信中…", guestbookAdmin: "管理者審査", guestbookEmail: "管理者メール",
      guestbookPassword: "パスワード", guestbookSignIn: "審査にログイン", guestbookSignOut: "ログアウト",
      guestbookApprove: "承認", guestbookReject: "拒否", guestbookDelete: "削除",
      guestbookPending: "承認待ち", guestbookApproved: "承認済み", guestbookRejected: "拒否",
      guestbookNotConfigured: "メッセージ機能を設定中です。現在送信できません。"
    }
  };

  let currentLanguage = "ja";
  let activeLightboxFilename = "";

  const getAlbumLocationText = (filename) => {
    const locations = window.weddingPhotoLocations || {};
    const catalog = window.weddingPhotoLocationCatalog || null;
    const albumLocation = window.weddingAlbumLocation || null;
    const locationRecord = locations[filename] || "";

    if (typeof locationRecord === "string" && locationRecord.trim()) {
      return locationRecord.trim();
    }
    if (locationRecord === true && catalog) {
      if (document.documentElement.lang === "ja") return catalog.ja;
      if (document.documentElement.lang === "en") return catalog.en;
      return catalog.zh;
    }
    if (albumLocation && albumLocation.confirmed) {
      if (document.documentElement.lang === "ja") {
        return "Industry Beans Newstead\nオーストラリア・クイーンズランド州・ニューステッド";
      }
      if (document.documentElement.lang === "en") {
        return "Industry Beans Newstead\nNewstead, Queensland, Australia";
      }
      return "Industry Beans Newstead\n澳洲・昆士蘭州・Newstead";
    }
    return "";
  };
  const storageGet = (key) => {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  };
  const storageSet = (key, value) => {
    try { localStorage.setItem(key, value); } catch (_) {}
  };
  const detectBrowserLanguage = () => {
    const locales = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "zh-TW"];
    const primary = String(locales[0] || "zh-TW").toLowerCase();
    if (primary.startsWith("zh")) return "zh-TW";
    if (primary.startsWith("ja")) return "ja";
    if (primary.startsWith("en")) return "en";
    return "zh-TW";
  };
  const detectLanguage = () => {
    const mode = storageGet("weddingLanguageMode");
    if (mode === "manual") {
      const saved = storageGet("weddingLanguage");
      if (saved && translations[saved]) return saved;
    }
    const savedAuto = storageGet("weddingLanguage");
    if (!mode && savedAuto && translations[savedAuto]) {
      storageSet("weddingLanguageMode", "manual");
      return savedAuto;
    }
    if (mode !== "manual" && savedAuto === "auto") return detectBrowserLanguage();
    return detectBrowserLanguage();
  };
  const translate = (key) => translations[currentLanguage][key] || translations.ja[key] || key;
  window.translateGuestbookKey = translate;
  const applyLanguage = (language, persist = true) => {
    if (!translations[language]) language = "ja";
    currentLanguage = language;
    if (persist) storageSet("weddingLanguage", language);
    document.documentElement.lang = language === "zh-TW" ? "zh-TW" : language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const text = translate(element.dataset.i18n);
      if (text.includes("<")) element.innerHTML = text;
      else element.textContent = text;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      element.setAttribute("aria-label", translate(element.dataset.i18nAria));
    });
    document.querySelectorAll("[data-language]").forEach((button) => {
      const mode = storageGet("weddingLanguageMode");
      const active = button.dataset.language === "auto"
        ? mode !== "manual"
        : mode === "manual" && button.dataset.language === language;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const menuToggle = document.querySelector(".menu-toggle");
    if (menuToggle) {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-label", translate(expanded ? "menuClose" : "menuOpen"));
    }
    document.querySelectorAll(".gallery-card").forEach((card) => {
      card.setAttribute("aria-label", `${translate("showPhoto")} ${card.dataset.index ? String(Number(card.dataset.index) + 1) : ""}`.trim());
      const cardImage = card.querySelector("img");
      if (cardImage && cardImage.src) {
        const filename = decodeURIComponent(cardImage.src.split("/").pop() || "");
        cardImage.alt = `${translate("photoAlt")}：${filename}`;
      }
    });
    const timelineJump = document.querySelector("#timeline-jump");
    if (timelineJump) timelineJump.textContent = translate("jumpToPhoto");
    const playToggle = document.querySelector(".lightbox-play-toggle");
    if (playToggle) {
      const state = playToggle.dataset.slideshowState || "idle";
      const stateKey = state === "playing" ? "slideshowPause" : state === "paused" ? "slideshowResume" : "slideshowPlay";
      playToggle.setAttribute("aria-label", translate(stateKey));
      const playLabel = playToggle.querySelector(".lightbox-play-label");
      const playIcon = playToggle.querySelector(".lightbox-play-icon");
      if (playLabel) playLabel.textContent = translate(stateKey);
      if (playIcon) playIcon.textContent = state === "playing" ? "Ⅱ" : "▶";
    }
    const clock = document.querySelector("#timeline-clock");
    if (clock) clock.setAttribute("aria-label", translate("clockLabel"));
    const lightboxClock = document.querySelector(".lightbox-roman-clock");
    if (lightboxClock) lightboxClock.setAttribute("aria-label", translate("clockLabel"));
    const lightboxTime = document.querySelector("#lightbox-photo-time");
    const lightboxLocation = document.querySelector("#lightbox-photo-location");
    if (lightboxTime) {
      const unknownValues = ["拍攝時間未知", "Time Unknown", "撮影時刻不明"];
      if (!lightboxTime.textContent.trim() || unknownValues.includes(lightboxTime.textContent.trim())) {
        lightboxTime.textContent = translate("timeUnknown");
      }
    }
    if (lightboxLocation) {
      const locationText = getAlbumLocationText(activeLightboxFilename);
      lightboxLocation.textContent = locationText || translate("locationUnknown");
    }
    const infoToggle = document.querySelector("#lightbox-info-toggle");
    const photoInfo = document.querySelector("#lightbox-photo-info");
    if (infoToggle && photoInfo) {
      const visible = !photoInfo.classList.contains("is-hidden");
      infoToggle.textContent = visible ? translate("hidePhotoInfo") : translate("showPhotoInfo");
      infoToggle.setAttribute("aria-label", infoToggle.textContent);
    }
    const previousButton = document.querySelector(".lightbox-prev");
    const nextButton = document.querySelector(".lightbox-next");
    if (previousButton) previousButton.setAttribute("aria-label", translate("previousPhoto"));
    if (nextButton) nextButton.setAttribute("aria-label", translate("nextPhoto"));
    const closeButton = document.querySelector(".lightbox-close");
    if (closeButton) closeButton.setAttribute("aria-label", translate("closePhoto"));
    const fontControls = document.querySelector(".font-controls");
    if (fontControls) {
      fontControls.setAttribute("aria-label", translate("fontControls"));
      const fontDecrease = fontControls.querySelector("[data-font-action='decrease']");
      const fontReset = fontControls.querySelector("[data-font-action='reset']");
      const fontIncrease = fontControls.querySelector("[data-font-action='increase']");
      if (fontDecrease) fontDecrease.setAttribute("aria-label", translate("decreaseFont"));
      if (fontReset) fontReset.setAttribute("aria-label", translate("resetFont"));
      if (fontIncrease) fontIncrease.setAttribute("aria-label", translate("increaseFont"));
    }
    const galleryNote = document.querySelector("#gallery-note");
    if (galleryNote && window.weddingPhotos) galleryNote.textContent = translate("galleryNote").replace("{count}", window.weddingPhotos.length);
  };

  currentLanguage = detectLanguage();
  applyLanguage(currentLanguage, false);
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.language === "auto") {
        storageSet("weddingLanguageMode", "auto");
        storageSet("weddingLanguage", "auto");
        applyLanguage(detectBrowserLanguage(), false);
      } else {
        storageSet("weddingLanguageMode", "manual");
        applyLanguage(button.dataset.language, true);
      }
    });
  });

  const createFontControls = () => {
    let fontScale = Number(localStorage.getItem("weddingFontScale") || "1");
    if (!Number.isFinite(fontScale)) fontScale = 1;
    fontScale = Math.max(0.8, Math.min(1.5, fontScale));

    const controls = document.createElement("div");
    controls.className = "font-controls";
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", translate("fontControls"));

    const decrease = document.createElement("button");
    decrease.type = "button";
    decrease.dataset.fontAction = "decrease";
    decrease.textContent = "A-";

    const reset = document.createElement("button");
    reset.type = "button";
    reset.dataset.fontAction = "reset";
    reset.textContent = "A";

    const increase = document.createElement("button");
    increase.type = "button";
    increase.dataset.fontAction = "increase";
    increase.textContent = "A+";

    const status = document.createElement("span");
    status.className = "font-controls-status";
    status.setAttribute("aria-live", "polite");

    const applyFontScale = (persist = true) => {
      fontScale = Math.round(fontScale * 10) / 10;
      fontScale = Math.max(0.8, Math.min(1.5, fontScale));
      document.documentElement.style.setProperty("--font-scale", String(fontScale));
      status.textContent = `${Math.round(fontScale * 100)}%`;
      decrease.disabled = fontScale <= 0.8;
      increase.disabled = fontScale >= 1.5;
      decrease.setAttribute("aria-label", translate("decreaseFont"));
      reset.setAttribute("aria-label", translate("resetFont"));
      increase.setAttribute("aria-label", translate("increaseFont"));
      if (persist) localStorage.setItem("weddingFontScale", String(fontScale));
    };

    decrease.addEventListener("click", () => { fontScale -= 0.1; applyFontScale(); });
    reset.addEventListener("click", () => { fontScale = 1; applyFontScale(); });
    increase.addEventListener("click", () => { fontScale += 0.1; applyFontScale(); });

    controls.append(decrease, reset, status, increase);
    document.body.append(controls);
    applyFontScale(false);
  };

  createFontControls();

  const initGuestbook = () => {
    return;
    const guestbook = document.querySelector("#guestbook");
    if (!guestbook) return;

    const urlMeta = document.querySelector('meta[name="supabase-url"]');
    const keyMeta = document.querySelector('meta[name="supabase-anon-key"]');
    const supabaseUrl = (urlMeta && urlMeta.content || "").trim().replace(/\/$/, "");
    const anonKey = (keyMeta && keyMeta.content || "").trim();
    const tableUrl = supabaseUrl ? `${supabaseUrl}/rest/v1/guestbook_messages` : "";
    const authUrl = supabaseUrl ? `${supabaseUrl}/auth/v1/token?grant_type=password` : "";
    const form = document.querySelector("#guestbook-form");
    const nameInput = document.querySelector("#guestbook-name");
    const messageInput = document.querySelector("#guestbook-message");
    const nameCount = document.querySelector("#guestbook-name-count");
    const messageCount = document.querySelector("#guestbook-message-count");
    const status = document.querySelector("#guestbook-status");
    const list = document.querySelector("#guestbook-list");
    const loadMore = document.querySelector("#guestbook-load-more");
    const honeypot = document.querySelector("#guestbook-website");
    let offset = 0;
    let hasMore = false;
    let adminToken = "";

    const setStatus = (text, isError = false) => {
      if (!status) return;
      status.textContent = text;
      status.classList.toggle("is-error", isError);
    };

    const publicHeaders = () => ({
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
      "Content-Type": "application/json"
    });

    const renderMessages = (messages) => {
      messages.forEach((item) => {
        const card = document.createElement("article");
        card.className = "guestbook-card";
        const name = document.createElement("h3");
        name.className = "guestbook-card-name";
        name.textContent = item.display_name;
        const message = document.createElement("p");
        message.className = "guestbook-card-message";
        message.textContent = item.message;
        const time = document.createElement("time");
        time.className = "guestbook-card-time";
        time.dateTime = item.created_at;
        time.textContent = new Intl.DateTimeFormat(document.documentElement.lang || "zh-TW", {
          year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
        }).format(new Date(item.created_at));
        card.append(name, message, time);
        list.append(card);
      });
    };

    const loadMessages = async (reset = false) => {
      if (!tableUrl || !anonKey) {
        setStatus(translate("guestbookNotConfigured"), true);
        return;
      }
      if (reset) {
        offset = 0;
        list.replaceChildren();
      }
      setStatus(translate("guestbookLoading"));
      try {
        const end = offset + 9;
        const response = await fetch(`${tableUrl}?select=id,display_name,message,created_at&status=eq.approved&order=created_at.desc&offset=${offset}&limit=10`, {
          headers: publicHeaders()
        });
        if (!response.ok) throw new Error(`Guestbook load failed: ${response.status}`);
        const messages = await response.json();
        renderMessages(messages);
        hasMore = messages.length === 10;
        offset += messages.length;
        loadMore.hidden = !hasMore;
        setStatus(messages.length || offset ? "" : translate("guestbookEmpty"));
      } catch (error) {
        setStatus(translate("guestbookSubmitError"), true);
        console.error(error);
      }
    };

    const updateCounts = () => {
      if (nameCount) nameCount.textContent = `${nameInput.value.length} / 30`;
      if (messageCount) messageCount.textContent = `${messageInput.value.length} / 500`;
    };

    nameInput.addEventListener("input", updateCounts);
    messageInput.addEventListener("input", updateCounts);
    updateCounts();

    let submitting = false;
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (submitting) return;

      const displayName = nameInput.value.trim();
      const message = messageInput.value.trim();
      if (!displayName || !message) {
        setStatus(translate("guestbookInvalid"), true);
        return;
      }
      if (displayName.length > 30 || message.length > 500) {
        setStatus(translate("guestbookTooLong"), true);
        return;
      }
      if (honeypot && honeypot.value) {
        setStatus(translate("guestbookSubmitError"), true);
        return;
      }
      if (!tableUrl || !anonKey) {
        setStatus(translate("guestbookNotConfigured"), true);
        return;
      }

      let lastSubmit = 0;
      try { lastSubmit = Number(sessionStorage.getItem("guestbookLastSubmit") || "0"); } catch (_) {}
      if (Date.now() - lastSubmit < 30000) {
        setStatus(translate("guestbookCooldown"), true);
        return;
      }

      submitting = true;
      const submitButton = form.querySelector("button[type='submit']");
      submitButton.disabled = true;
      setStatus(translate("guestbookLoading"));
      try {
        const response = await fetch(tableUrl, {
          method: "POST",
          headers: publicHeaders(),
          body: JSON.stringify({
            display_name: displayName,
            message,
            status: "pending"
          })
        });
        if (!response.ok) throw new Error(`Guestbook insert failed: ${response.status}`);
        try { sessionStorage.setItem("guestbookLastSubmit", String(Date.now())); } catch (_) {}
        form.reset();
        updateCounts();
        setStatus(translate("guestbookSuccess"));
      } catch (error) {
        setStatus(translate("guestbookSubmitError"), true);
        console.error(error);
      } finally {
        submitting = false;
        submitButton.disabled = false;
      }
    });

    loadMore.addEventListener("click", () => loadMessages(false));

    const adminLogin = document.querySelector("#guestbook-admin-login");
    const adminActions = document.querySelector("#guestbook-admin-actions");
    const pendingList = document.querySelector("#guestbook-pending-list");
    const signOutButton = document.querySelector("#guestbook-admin-signout");
    signOutButton.addEventListener("click", () => {
      adminToken = "";
      adminLogin.hidden = false;
      adminActions.hidden = true;
      pendingList.replaceChildren();
    });
    adminLogin.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!authUrl || !anonKey) {
        setStatus(translate("guestbookNotConfigured"), true);
        return;
      }
      const emailInput = document.querySelector("#guestbook-admin-email");
      const passwordInput = document.querySelector("#guestbook-admin-password");
      try {
        const response = await fetch(authUrl, {
          method: "POST",
          headers: publicHeaders(),
          body: JSON.stringify({
            email: emailInput.value.trim(),
            password: passwordInput.value
          })
        });
        if (!response.ok) throw new Error(`Admin sign-in failed: ${response.status}`);
        const session = await response.json();
        adminToken = session.access_token;
        adminLogin.hidden = true;
        adminActions.hidden = false;
        await loadPendingMessages();
      } catch (error) {
        setStatus(translate("guestbookSubmitError"), true);
        console.error(error);
      }
    });

    const adminHeaders = () => ({
      apikey: anonKey,
      Authorization: `Bearer ${adminToken}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal"
    });

    const loadPendingMessages = async () => {
      if (!tableUrl || !adminToken) return;
      try {
        const response = await fetch(`${tableUrl}?select=id,display_name,message,created_at,status&status=eq.pending&order=created_at.desc`, {
          headers: adminHeaders()
        });
        if (!response.ok) throw new Error(`Pending load failed: ${response.status}`);
        const messages = await response.json();
        pendingList.replaceChildren();
        if (!messages.length) {
          const empty = document.createElement("p");
          empty.textContent = translate("guestbookPending");
          pendingList.append(empty);
          return;
        }
        messages.forEach((item) => {
          const row = document.createElement("article");
          row.className = "guestbook-admin-row";
          const content = document.createElement("p");
          content.textContent = `${item.display_name}: ${item.message}`;
          const actions = document.createElement("div");
          actions.className = "guestbook-admin-row-actions";
          const approve = document.createElement("button");
          approve.type = "button";
          approve.dataset.i18n = "guestbookApprove";
          approve.textContent = translate("guestbookApprove");
          const reject = document.createElement("button");
          reject.type = "button";
          reject.dataset.i18n = "guestbookReject";
          reject.textContent = translate("guestbookReject");
          const remove = document.createElement("button");
          remove.type = "button";
          remove.dataset.i18n = "guestbookDelete";
          remove.textContent = translate("guestbookDelete");
          approve.addEventListener("click", () => moderateMessage(item.id, "approved"));
          reject.addEventListener("click", () => moderateMessage(item.id, "rejected"));
          remove.addEventListener("click", () => deleteMessage(item.id));
          actions.append(approve, reject, remove);
          row.append(content, actions);
          pendingList.append(row);
        });
      } catch (error) {
        setStatus(translate("guestbookSubmitError"), true);
        console.error(error);
      }
    };

    const moderateMessage = async (id, statusValue) => {
      try {
        const response = await fetch(`${tableUrl}?id=eq.${encodeURIComponent(id)}`, {
          method: "PATCH",
          headers: adminHeaders(),
          body: JSON.stringify({ status: statusValue })
        });
        if (!response.ok) throw new Error(`Moderation failed: ${response.status}`);
        await loadPendingMessages();
        await loadMessages(true);
      } catch (error) {
        setStatus(translate("guestbookSubmitError"), true);
        console.error(error);
      }
    };

    const deleteMessage = async (id) => {
      try {
        const response = await fetch(`${tableUrl}?id=eq.${encodeURIComponent(id)}`, {
          method: "DELETE",
          headers: adminHeaders()
        });
        if (!response.ok) throw new Error(`Delete failed: ${response.status}`);
        await loadPendingMessages();
        await loadMessages(true);
      } catch (error) {
        setStatus(translate("guestbookSubmitError"), true);
        console.error(error);
      }
    };

    loadMessages(true);
  };

  // Guestbook integration is handled by assets/js/guestbook.js.

  if (!Array.isArray(window.weddingPhotos)) {
    throw new Error("Wedding photo list is missing. Check assets/js/photos.js.");
  }

  const photoNames = [...window.weddingPhotos].sort((first, second) => {
    return first.localeCompare(second, undefined, { numeric: true, sensitivity: "base" });
  });
  const photoTimes = window.weddingPhotoTimes || {};
  const photoDate = window.weddingPhotoDate || "";
  const photoLocations = window.weddingPhotoLocations || {};
  const photoLocationCatalog = window.weddingPhotoLocationCatalog || null;
  const albumLocation = window.weddingAlbumLocation || null;
  const getPhotoTime = (filename) => photoTimes[filename] || translate("noTime");
  const makeImagePath = (filename) => `images/${encodeURIComponent(filename)}`;

  document.querySelectorAll("[data-photo-index]").forEach((image) => {
    const filename = photoNames[Number(image.dataset.photoIndex)];
    const frame = image.closest(".photo-frame, .hero-photo");
    const placeholder = frame && frame.querySelector(".photo-placeholder");
    if (!filename || !placeholder) return;

    image.alt = `${translate("photoAlt")}：${filename}`;
    image.decoding = "async";
    placeholder.hidden = false;
    image.addEventListener("load", () => { placeholder.hidden = true; }, { once: true });
    image.addEventListener("error", () => {
      image.hidden = true;
      placeholder.hidden = false;
    }, { once: true });
    image.src = makeImagePath(filename);
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      menuToggle.setAttribute("aria-label", translate(expanded ? "menuClose" : "menuOpen"));
      primaryNav.classList.toggle("is-open", !expanded);
    });
    primaryNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", translate("menuOpen"));
        primaryNav.classList.remove("is-open");
      }
    });
  }

  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    const updateBackToTop = () => backToTop.classList.toggle("is-visible", window.scrollY > 420);
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const dots = Array.from(document.querySelectorAll(".carousel-dot"));
  if (slides.length) {
    let activeSlide = 0;
    let timer;
    const showSlide = (index) => {
      activeSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => slide.classList.toggle("is-active", slideIndex === activeSlide));
      dots.forEach((dot, dotIndex) => {
        const isCurrent = dotIndex === activeSlide;
        dot.classList.toggle("is-active", isCurrent);
        if (isCurrent) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    };
    const restartTimer = () => {
      window.clearInterval(timer);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        timer = window.setInterval(() => showSlide(activeSlide + 1), 6000);
      }
    };
    document.querySelectorAll("[data-slide]").forEach((button) => {
      button.addEventListener("click", () => {
        showSlide(activeSlide + (button.dataset.slide === "next" ? 1 : -1));
        restartTimer();
      });
    });
    dots.forEach((dot, index) => dot.addEventListener("click", () => {
      showSlide(index);
      restartTimer();
    }));
    restartTimer();
  }

  const gallery = document.querySelector("#gallery-grid");
  if (gallery) {
    const galleryNote = document.querySelector("#gallery-note");
    const emptyGallery = document.querySelector("#empty-gallery");
    if (galleryNote) galleryNote.textContent = translate("galleryNote").replace("{count}", String(photoNames.length));
    if (emptyGallery) emptyGallery.hidden = photoNames.length !== 0;

    photoNames.forEach((filename, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "gallery-card";
      card.dataset.index = String(index);
      card.setAttribute("aria-label", `${translate("showPhoto")} ${filename}`);

      const image = document.createElement("img");
      image.alt = `${translate("photoAlt")}：${filename}`;
      image.loading = "lazy";
      image.decoding = "async";

      const placeholder = document.createElement("div");
      placeholder.className = "photo-placeholder";
      placeholder.hidden = true;
      placeholder.setAttribute("aria-hidden", "true");
      const label = document.createElement("span");
      label.textContent = filename;
      const ornament = document.createElement("i");
      placeholder.append(label, ornament);

      image.addEventListener("error", () => {
        image.hidden = true;
        placeholder.hidden = false;
      }, { once: true });
      image.src = makeImagePath(filename);

      const caption = document.createElement("span");
      caption.className = "card-caption";
      caption.textContent = filename;
      card.append(image, placeholder, caption);
      gallery.append(card);
    });

    const timelineRange = document.querySelector("#timeline-slider");
    const timelineCurrent = document.querySelector("#timeline-current");
    const timelinePreview = document.querySelector("#timeline-preview");
    const timelinePreviewName = document.querySelector("#timeline-preview-name");
    const timelineMarkers = document.querySelector("#timeline-markers");
    const timelineJump = document.querySelector("#timeline-jump");
    let timelineIndex = 0;
    let targetTimer;
    const formatPhotoNumber = (index) => String(index + 1).padStart(3, "0");
    const updateAnalogClock = (timeValue) => {
      const match = /^(\d{1,2}):(\d{2})$/.exec(timeValue || "");
      const hourHand = document.querySelector("#clock-hour");
      const minuteHand = document.querySelector("#clock-minute");
      if (!match || !hourHand || !minuteHand) return;
      const hours = Number(match[1]) % 12;
      const minutes = Number(match[2]);
      hourHand.style.transform = `rotate(${hours * 30 + minutes * 0.5}deg)`;
      minuteHand.style.transform = `rotate(${minutes * 6}deg)`;
    };
    const updateTimeline = (index) => {
      if (!photoNames.length || !timelineRange) return;
      timelineIndex = Math.max(0, Math.min(index, photoNames.length - 1));
      const filename = photoNames[timelineIndex];
      timelineRange.value = String(timelineIndex);
      if (timelineCurrent) {
        timelineCurrent.textContent = `${translate("photoNumber")} ${formatPhotoNumber(timelineIndex)} / ${photoNames.length} · ${translate("captureTime")} ${getPhotoTime(filename)}`;
      }
      updateAnalogClock(getPhotoTime(filename));
      if (timelinePreview) {
        timelinePreview.hidden = false;
        timelinePreview.alt = "";
        timelinePreview.src = makeImagePath(filename);
      }
      if (timelinePreviewName) timelinePreviewName.textContent = `${getPhotoTime(filename)} · ${filename}`;
      if (timelineMarkers) {
        timelineMarkers.querySelectorAll(".timeline-marker").forEach((marker) => {
          marker.classList.toggle("is-active", Number(marker.dataset.index) === timelineIndex);
        });
      }
    };

    if (timelineRange) {
      timelineRange.max = String(Math.max(0, photoNames.length - 1));
      timelineRange.disabled = photoNames.length === 0;
      if (timelineJump) timelineJump.disabled = photoNames.length === 0;

      const firstLabel = document.querySelector("#timeline-first-label");
      const lastLabel = document.querySelector("#timeline-last-label");
      if (firstLabel) firstLabel.textContent = photoNames.length ? getPhotoTime(photoNames[0]) : "--:--";
      if (lastLabel) lastLabel.textContent = photoNames.length ? getPhotoTime(photoNames[photoNames.length - 1]) : "--:--";

      if (timelineMarkers && photoNames.length) {
        const markerIndexes = [];
        for (let index = 0; index < photoNames.length; index += 50) markerIndexes.push(index);
        if (markerIndexes[markerIndexes.length - 1] !== photoNames.length - 1) {
          markerIndexes.push(photoNames.length - 1);
        }
        markerIndexes.forEach((index) => {
          const marker = document.createElement("button");
          marker.type = "button";
          marker.className = "timeline-marker";
          marker.dataset.index = String(index);
          const time = getPhotoTime(photoNames[index]);
          marker.textContent = time;
          marker.setAttribute("aria-label", `${translate("selectPhoto")} ${index + 1}、${time}`);
          marker.addEventListener("click", () => updateTimeline(index));
          timelineMarkers.append(marker);
        });
      }

      timelineRange.addEventListener("input", () => updateTimeline(Number(timelineRange.value)));
      if (timelineJump) {
        timelineJump.addEventListener("click", () => {
          const card = gallery.children[timelineIndex];
          if (!card) return;
          card.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            block: "center"
          });
          card.classList.add("is-timeline-target");
          window.clearTimeout(targetTimer);
          targetTimer = window.setTimeout(() => card.classList.remove("is-timeline-target"), 1600);
        });
      }
      updateTimeline(0);
      if (timelinePreview) {
        timelinePreview.addEventListener("error", () => { timelinePreview.hidden = true; });
      }
    }

    const lightbox = document.querySelector("#lightbox");
    if (lightbox && photoNames.length) {
      const lightboxImage = lightbox.querySelector(".lightbox-image");
      const lightboxPlaceholder = lightbox.querySelector(".lightbox-placeholder");
      const caption = lightbox.querySelector(".lightbox-caption");
      const playToggle = lightbox.querySelector(".lightbox-play-toggle");
      const playIcon = lightbox.querySelector(".lightbox-play-icon");
      const playLabel = lightbox.querySelector(".lightbox-play-label");
      let currentIndex = 0;
      let slideshowTimer;
      let isSlideshowPlaying = false;
      let isSlideshowPaused = false;
      const photoInfo = lightbox.querySelector("#lightbox-photo-info");
      const infoToggle = lightbox.querySelector("#lightbox-info-toggle");
      const infoDate = lightbox.querySelector("#lightbox-photo-date");
      const infoTime = lightbox.querySelector("#lightbox-photo-time");
      const infoLocation = lightbox.querySelector("#lightbox-photo-location");
      const infoHour = lightbox.querySelector("#lightbox-clock-hour");
      const infoMinute = lightbox.querySelector("#lightbox-clock-minute");

      const updateLightboxPhotoInfo = (filename) => {
        const timeValue = photoTimes[filename] || "";
        const locationValue = getAlbumLocationText(filename);
        infoDate.textContent = photoDate
          ? new Intl.DateTimeFormat(document.documentElement.lang || "zh-TW", { year: "numeric", month: "short", day: "numeric" }).format(new Date(`${photoDate}T00:00:00`))
          : "—";
        infoTime.textContent = timeValue || translate("timeUnknown");
        infoLocation.textContent = locationValue || translate("locationUnknown");

        const clockMatch = /^(\d{1,2}):(\d{2})$/.exec(timeValue);
        if (clockMatch && infoHour && infoMinute) {
          const hours = Number(clockMatch[1]) % 12;
          const minutes = Number(clockMatch[2]);
          infoHour.style.transform = `rotate(${hours * 30 + minutes * 0.5}deg)`;
          infoMinute.style.transform = `rotate(${minutes * 6}deg)`;
        } else if (infoHour && infoMinute) {
          infoHour.style.transform = "rotate(0deg)";
          infoMinute.style.transform = "rotate(0deg)";
        }
      };

      const savedInfoVisibility = storageGet("lightboxPhotoInfoVisible");
      const infoInitiallyHidden = savedInfoVisibility === "hidden";
      photoInfo.classList.toggle("is-hidden", infoInitiallyHidden);
      infoToggle.setAttribute("aria-pressed", String(!infoInitiallyHidden));
      infoToggle.textContent = infoInitiallyHidden ? translate("showPhotoInfo") : translate("hidePhotoInfo");
      infoToggle.setAttribute("aria-label", infoToggle.textContent);
      infoToggle.addEventListener("click", () => {
        const hidden = photoInfo.classList.toggle("is-hidden");
        infoToggle.setAttribute("aria-pressed", String(!hidden));
        infoToggle.textContent = hidden ? translate("showPhotoInfo") : translate("hidePhotoInfo");
        infoToggle.setAttribute("aria-label", infoToggle.textContent);
        storageSet("lightboxPhotoInfoVisible", hidden ? "hidden" : "visible");
      });
      const updatePlayToggle = () => {
        playToggle.setAttribute("aria-pressed", String(isSlideshowPlaying));
        const state = isSlideshowPlaying ? (isSlideshowPaused ? "paused" : "playing") : "idle";
        playToggle.dataset.slideshowState = state;
        const stateKey = state === "playing" ? "slideshowPause" : state === "paused" ? "slideshowResume" : "slideshowPlay";
        playToggle.setAttribute("aria-label", translate(stateKey));
        playIcon.textContent = state === "playing" ? "Ⅱ" : "▶";
        playLabel.textContent = translate(stateKey);
      };
      const stopSlideshow = () => {
        window.clearInterval(slideshowTimer);
        isSlideshowPlaying = false;
        isSlideshowPaused = false;
        updatePlayToggle();
      };
      const openPhoto = (index) => {
        currentIndex = (index + photoNames.length) % photoNames.length;
        const filename = photoNames[currentIndex];
        activeLightboxFilename = filename;
        updateTimeline(currentIndex);
        updateLightboxPhotoInfo(filename);
        lightboxImage.hidden = true;
        lightboxPlaceholder.hidden = false;
        lightboxImage.alt = `${translate("photoAlt")}：${filename}`;
        lightboxPlaceholder.querySelector("span").textContent = filename;
        caption.textContent = filename;
        lightboxImage.onload = () => {
          lightboxImage.hidden = false;
          lightboxPlaceholder.hidden = true;
        };
        lightboxImage.onerror = () => {
          lightboxImage.hidden = true;
          lightboxPlaceholder.hidden = false;
        };
        lightboxImage.src = makeImagePath(filename);
        if (!lightbox.open) lightbox.showModal();
      };
      gallery.addEventListener("click", (event) => {
        const card = event.target.closest(".gallery-card");
        if (card) openPhoto(Number(card.dataset.index));
      });
      playToggle.addEventListener("click", () => {
        if (isSlideshowPlaying) {
          isSlideshowPaused = !isSlideshowPaused;
          if (isSlideshowPaused) {
            window.clearInterval(slideshowTimer);
          } else {
            slideshowTimer = window.setInterval(() => openPhoto(currentIndex + 1), 5000);
          }
          updatePlayToggle();
          return;
        }
        isSlideshowPlaying = true;
        isSlideshowPaused = false;
        updatePlayToggle();
        slideshowTimer = window.setInterval(() => openPhoto(currentIndex + 1), 5000);
      });
      updatePlayToggle();
      lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
      lightbox.querySelector(".lightbox-prev").addEventListener("click", () => openPhoto(currentIndex - 1));
      lightbox.querySelector(".lightbox-next").addEventListener("click", () => openPhoto(currentIndex + 1));
      lightbox.addEventListener("close", stopSlideshow);
      lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) lightbox.close();
      });
      lightbox.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") openPhoto(currentIndex + 1);
        if (event.key === "ArrowLeft") openPhoto(currentIndex - 1);
      });
    }
  }
})();
