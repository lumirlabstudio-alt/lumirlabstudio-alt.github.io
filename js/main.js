(function () {
  "use strict";

  var root = document.documentElement;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  var I18N = {
    en: {
      titleHome: "LumirLab Studio — Independent Software & AI Innovation",
      descHome: "LumirLab Studio is an independent software and AI innovation studio in New Zealand. Explore LumirRGB and Alarme.",
      skip: "Skip to content",
      navProjects: "Projects",
      navAbout: "About",
      navApproach: "Approach",
      navContact: "Contact",
      contactBtn: "Get in touch",
      heroH1: "Ideas deserve<br>to become<br><span class=\"accent\">reality.</span>",
      heroLede: "LumirLab Studio is an independent software and AI innovation studio. We build practical tools that turn ideas into reality.",
      heroExplore: "Explore featured projects",
      heroApproach: "Our approach",
      heroMeta1: "Independent studio",
      heroMeta2: "Software & AI",
      heroMeta3: "New Zealand",
      stageIdea: "The Idea",
      stageBuild: "The Build",
      stageReality: "The Reality",
      aboutStatement: "We turn ideas into practical software.",
      aboutP1: "LumirLab Studio is an independent software and AI innovation studio. We work at the intersection of practical software and intelligent technology, helping ideas move from concept to something usable.",
      aboutP2: "Our approach is deliberately focused: understand the problem, build the simplest thing that works, and improve it based on real use. We keep the scope clear, the interface calm, and the engineering honest.",
      aboutFactLabel: "Independent studio",
      aboutFactValue: "New Zealand",
      projectsHeading: "Featured projects",
      projectsLead: "Two projects, shown in full.",
      metaWindows: "Windows desktop",
      metaRgb: "RGB and hardware",
      viewProject: "View project",
      lumirgbTitle: "LumirRGB",
      lumirgbDesc: "RGB and hardware control in a focused desktop application.",
      alarmTitle: "Alarme",
      alarmDesc: "An Android application that combines alarm functionality with English learning.",
      metaAndroid: "Android app",
      metaFlutter: "Built with Flutter",
      approachHeading: "Our approach",
      approachLead: "Think. Build. Improve.",
      think: "Think",
      thinkDesc: "Start with the problem, the user and the constraint. A clear scope is more valuable than a fast guess.",
      build: "Build",
      buildDesc: "Make the simplest version that works. Keep it usable, observable and easy to change.",
      improve: "Improve",
      improveDesc: "Use real feedback and real use to refine the product. Improve the thing people actually rely on.",
      approachClose: "Ideas deserve more than a concept. They deserve software that holds up.",
      contactHeading: "Let's talk.",
      contactLead: "For project enquiries, collaborations or a conversation about software and AI, get in touch. Please include your name, what you are building, and any timeline or constraints.",
      enquiries: "Project enquiries",
      enquiriesDesc: "The public repository is the best place for project enquiries and corrections.",
      viewGitHub: "View GitHub",
      panelNote: "Independent software and AI innovation. New Zealand.",
      tagline: "We are here to shine.",
      newZealand: "New Zealand",
      github: "GitHub",
      backToProjects: "Back to projects",
      nextProject: "Next project",
      lumirgbPageDesc: "Windows desktop software for RGB and hardware control.",
      platform: "Platform",
      platformValue: "Windows desktop software",
      focus: "Focus",
      focusValue: "RGB and hardware control",
      overview: "Overview",
      lumirgbOverviewP1: "LumirRGB is a Windows desktop application I am building to give people direct control over RGB lighting and connected hardware. I started it because most RGB software is heavy and bloated, so I wanted something lightweight that stays out of the way while you work or play.",
      lumirgbOverviewP2: "I am keeping it focused on one thing: practical control you can trust. The goal is clear actions and results you can see, not a menu of options you will never use.",
      designFocus: "Design focus",
      designFocusP1: "Direct control, clear outcomes. The interface should feel like a tool for getting a result, not a showcase of options.",
      alarmPageDesc: "An Android application built with Flutter that combines alarm functionality with English learning.",
      androidApp: "Android app",
      builtWith: "Built with",
      alarmFocus: "Alarm and English learning",
      alarmOverviewP1: "Alarme is an Android application built with Flutter. It brings alarm functionality and English learning together in a single app, creating a daily routine that starts with waking up and continues with language practice.",
      alarmOverviewP2: "The app is designed around two clear purposes: an alarm and English learning. Both should remain immediate and easy to understand, without turning the experience into a separate lesson tool.",
      alarmDesignFocus: "A single habit, two purposes. The alarm and the learning moment should feel connected, not competing.",
      figcaptionAlarm: "Illustrative Android interface for Alarme, showing an alarm time and an English learning card.",
      figcaptionAlarmReplace: "Illustrative preview. Replace this image with a real screenshot of Alarme when available.",

      journeyHeading: "Development Journey",
      journeyLead: "How LumirRGB came to be.",
      journeyIdea: "Initial idea",
      journeyProblem: "Problem to solve",
      journeyTech: "Technology choice",
      journeyChallenge: "Technical challenges",
      journeyCompleted: "What's been completed",
      journeyFuture: "Future roadmap",
      journeyStatusCompleted: "Completed",
      journeyStatusPlanned: "Planned",
      journeyLumiRGBIdea: "A lightweight RGB control tool for Windows gamers who care about FPS and system performance.",
      journeyLumiRGBProblem: "Most RGB software consumes too many system resources, forcing people to choose between great lighting and smooth performance.",
      journeyLumiRGBTech: "Rust was chosen for its performance, memory safety, and low resource overhead — critical for gaming workloads.",
      journeyLumiRGBChallenge: "Integrating with Windows RGB hardware APIs while keeping the application responsive and lightweight.",
      journeyLumiRGBCompleted: "Core RGB control, hardware device management, and a focused desktop interface.",
      journeyLumiRGBFuture: "Support for more hardware brands, additional lighting effects, and game-sync features.",
      journeyALARMEIdea: "An alarm app that turns waking up into a daily English learning habit.",
      journeyALARMEProblem: "Many Vietnamese learners want to practice English daily but struggle to build a consistent habit.",
      journeyALARMETech: "Flutter was chosen for its cross-platform capabilities and smooth mobile experience.",
      journeyALARMEChallenge: "Running reliable background alarms and audio playback on Android without draining battery.",
      journeyALARMECompleted: "Alarm functionality, English learning cards, and a clean mobile interface.",
      journeyALARMEFuture: "More lesson types, progress tracking, and personalized learning paths.",
      visionHeading: "Future Vision",
      visionLead: "Where we are going next.",
      currentProduct: "Current Product",
      developmentVision: "Development Vision",
      futureRoadmap: "Future Roadmap",
      lumiVision: "Grow LumirRGB into a platform for managing and customising peripherals from multiple brands in one place.",
      lumiNearTerm: "Near-term Development Goals",
      lumiKeyboard: "Keyboard customisation support",
      lumiMouse: "Mouse customisation support",
      lumiDpi: "Mouse DPI adjustment",
      lumiLighting: "RGB lighting for mouse and keyboard",
      lumiBrands: "Expand compatibility across many device brands",
      lumiLongTerm: "Long-term Vision",
      lumiFutureBrands: "Support for all compatible keyboard and mouse brands, including those from China",
      lumiUnlimited: "No limits on which brands we support, whether famous or popular",
      lumiIdeas: "Keep exploring new ideas after the initial goals are done",
      lumiUIXI: "Continuously improve features, technology and UX/UI design",
      lumiShineMessage: "LumirLab Studio — We are here to shine.",
      alarmShineMessage: "LumirLab Studio — We are here to shine.",
      alarmMultilingual: "Development Direction 01 — Multilingual Learning",
      alarmMultilingualDesc: "Expand the app to serve learners from many countries and language pairs — Vietnamese learning English, Japanese learning English, Vietnamese learning Japanese, and English speakers learning other languages.",
      alarmCalendar: "Development Direction 02 — Smart Calendar & Reminder",
      alarmCalendarDesc: "Build a calendar to track important deadlines: subscriptions, warranties, recurring services, and documents with expiry dates.",
      alarmCamera: "Development Direction 03 — Camera Scan & Smart Recognition",
      alarmCameraDesc: "Add in-app camera scanning to recognize product names, service names, purchase dates, and renewal/expiry dates, then create calendar events and reminders after user confirmation.",
      alarmVision: "Grow ALARME from an English learning app into a multilingual learning tool and a life-management companion.",
      sharedPhilosophy: "Shared Development Philosophy",
      sharedPhilosophyDesc: "We are here to shine — continuously exploring, testing, and evolving features, technology, UX, and design based on real user needs and new development goals.",
      shineMessage: "LumirLab Studio — We are here to shine.",
    },
    vi: {
      titleHome: "LumirLab Studio — Phần mềm độc lập & đổi mới AI",
      descHome: "LumirLab Studio là studio phần mềm và đổi mới AI độc lập tại New Zealand. Khám phá LumirRGB và Alarme.",
      skip: "Bỏ qua nội dung",
      navProjects: "Dự án",
      navAbout: "Về chúng tôi",
      navApproach: "Phương pháp",
      navContact: "Liên hệ",
      contactBtn: "Liên hệ",
      heroH1: "Ý tưởng xứng đáng<br>trở thành<br><span class=\"accent\">hiện thực.</span>",
      heroLede: "LumirLab Studio là studio phần mềm và đổi mới AI độc lập. Chúng tôi xây dựng các công cụ thực tế biến ý tưởng thành hiện thực.",
      heroExplore: "Khám phá các dự án nổi bật",
      heroApproach: "Phương pháp của chúng tôi",
      heroMeta1: "Studio độc lập",
      heroMeta2: "Phần mềm & AI",
      heroMeta3: "New Zealand",
      stageIdea: "Ý tưởng",
      stageBuild: "Quá trình xây dựng",
      stageReality: "Sản phẩm thực tế",
      aboutStatement: "Chúng tôi biến ý tưởng thành phần mềm thực tế.",
      aboutP1: "LumirLab Studio là studio phần mềm và đổi mới AI độc lập. Chúng tôi làm việc tại giao điểm giữa phần mềm thực tế và công nghệ thông minh, giúp ý tưởng chuyển từ khái niệm thành những thứ có thể sử dụng.",
      aboutP2: "Phương pháp của chúng tôi được tập trung rõ ràng: hiểu vấn đề, xây dựng thứ đơn giản nhất có thể hoạt động, và cải thiện dựa trên sử dụng thực tế. Chúng tôi giữ phạm vi rõ ràng, giao diện bình tĩnh, và kỹ thuật trung thực.",
      aboutFactLabel: "Studio độc lập",
      aboutFactValue: "New Zealand",
      projectsHeading: "Dự án nổi bật",
      projectsLead: "Hai dự án, được trình bày đầy đủ.",
      metaWindows: "Ứng dụng máy tính để bàn Windows",
      metaRgb: "RGB và phần cứng",
      viewProject: "Xem dự án",
      lumirgbTitle: "LumirRGB",
      lumirgbDesc: "Kiểm soát RGB và phần cứng trong một ứng dụng máy tính để bàn tập trung.",
      alarmTitle: "Alarme",
      alarmDesc: "Ứng dụng Android kết hợp chức năng báo thức và học tiếng Anh.",
      metaAndroid: "Ứng dụng Android",
      metaFlutter: "Xây dựng với Flutter",
      approachHeading: "Phương pháp của chúng tôi",
      approachLead: "Suy nghĩ. Xây dựng. Cải thiện.",
      think: "Suy nghĩ",
      thinkDesc: "Bắt đầu từ vấn đề, người dùng và ràng buộc. Phạm vi rõ ràng có giá trị hơn một ước đoán nhanh.",
      build: "Xây dựng",
      buildDesc: "Làm nên phiên bản đơn giản nhất hoạt động. Giữ nó sử dụng được, quan sát được và dễ thay đổi.",
      improve: "Cải thiện",
      improveDesc: "Sử dụng phản hồi thực tế và sử dụng thực tế để tinh chỉnh sản phẩm. Cải thiện thứ mà người dùng thực sự phụ thuộc.",
      approachClose: "Ý tưởng xứng đáng hơn chỉ là một khái niệm. Chúng xứng đáng phần mềm bền chắc.",
      contactHeading: "Hãy nói chuyện.",
      contactLead: "Đối với câu hỏi về dự án, hợp tác hoặc một cuộc trò chuyện về phần mềm và AI, hãy liên hệ. Vui lòng cung cấp tên của bạn, những gì bạn đang xây dựng, và bất kỳ khung thời gian hoặc ràng buộc nào.",
      enquiries: "Câu hỏi về dự án",
      enquiriesDesc: "Kho lưu trữ công cộng là nơi tốt nhất cho các câu hỏi và sửa lỗi về dự án.",
      viewGitHub: "Xem GitHub",
      panelNote: "Phần mềm độc lập và đổi mới AI. New Zealand.",
      tagline: "Chúng tôi đến để tỏa sáng.",
      newZealand: "New Zealand",
      github: "GitHub",
      backToProjects: "Quay lại dự án",
      nextProject: "Dự án tiếp theo",
      lumirgbPageDesc: "Phần mềm máy tính để bàn Windows cho kiểm soát RGB và phần cứng.",
      platform: "Nền tảng",
      platformValue: "Phần mềm máy tính để bàn Windows",
      focus: "Tập trung",
      focusValue: "Kiểm soát RGB và phần cứng",
      overview: "Tổng quan",
      lumirgbOverviewP1: "LumirRGB là một ứng dụng máy tính để bàn Windows mà tôi đang xây dựng để mọi người kiểm soát ánh sáng RGB và phần cứng kết nối một cách trực tiếp. Tôi bắt đầu dự án vì phần mềm RGB hiện nay thường nặng nề và phình to, nên tôi muốn có thứ nhẹ nhàng, không cản trở công việc hay giải trí.",
      lumirgbOverviewP2: "Tôi giữ nó tập trung vào một điều duy nhất: kiểm soát thực tế mà bạn có thể tin tưởng. Mục tiêu là những hành động rõ ràng và kết quả bạn thấy được, không phải một menu các tùy chọn chưa bao giờ dùng.",
      designFocus: "Tập trung thiết kế",
      designFocusP1: "Kiểm soát trực tiếp, kết quả rõ ràng. Giao diện nên cảm thấy như một công cụ để đạt được một kết quả, không phải một trưng bày các tùy chọn.",
      alarmPageDesc: "Ứng dụng Android được xây dựng với Flutter kết hợp chức năng báo thức và học tiếng Anh.",
      androidApp: "Ứng dụng Android",
      builtWith: "Xây dựng với",
      alarmFocus: "Báo thức và học tiếng Anh",
      alarmOverviewP1: "Alarme là một ứng dụng Android được xây dựng với Flutter. Nó kết hợp chức năng báo thức và học tiếng Anh vào một ứng dụng duy nhất, tạo một thói quen hàng ngày bắt đầu từ việc thức dậy và tiếp tục với thực hành ngôn ngữ.",
      alarmOverviewP2: "Ứng dụng được thiết kế xung quanh hai mục đích rõ ràng: một báo thức và học tiếng Anh. Cả hai nên giữ ngay lập tức và dễ hiểu, mà không biến trải nghiệm thành một công cụ bài học riêng biệt.",
      alarmDesignFocus: "Một thói quen, hai mục đích. Báo thức và khoảnh khắc học tập nên cảm thấy kết nối, không cạnh tranh.",
      figcaptionAlarm: "Giao diện Android minh họa cho Alarme, hiển thị thời gian báo thức và thẻ học tiếng Anh.",
      figcaptionAlarmReplace: "Xem trước minh họa. Thay thế ảnh này bằng ảnh chụp màn hình thực tế của Alarme khi có sẵn.",

      journeyHeading: "Quá trình phát triển",
      journeyLead: "Cách LumirRGB ra đời.",
      journeyIdea: "Ý tưởng ban đầu",
      journeyProblem: "Vấn đề cần giải quyết",
      journeyTech: "Lựa chọn công nghệ",
      journeyChallenge: "Thách thức kỹ thuật",
      journeyCompleted: "Đã hoàn thành",
      journeyFuture: "Lộ trình tương lai",
      journeyStatusCompleted: "Hoàn thành",
      journeyStatusPlanned: "Dự kiến",
      journeyLumiRGBIdea: "Một công cụ kiểm soát RGB nhẹ cho người dùng Windows muốn điều khiển ánh sáng mà không hy sinh hiệu năng hệ thống.",
      journeyLumiRGBProblem: "Hầu hết phần mềm RGB tiêu tốn quá nhiều tài nguyên hệ thống, buộc mọi người phải chọn giữa ánh đèn đẹp mắt và hiệu năng mượt mà.",
      journeyLumiRGBTech: "Rust được chọn vì hiệu năng, an toàn bộ nhớ và chi phí tài nguyên thấp — rất quan trọng cho các tác vụ chơi game.",
      journeyLumiRGBChallenge: "Tích hợp với API phần cứng RGB của Windows trong khi vẫn giữ ứng dụng phản hồi nhanh và nhẹ.",
      journeyLumiRGBCompleted: "Điều khiển RGB cốt lõi, quản lý thiết bị phần cứng và giao diện máy tính để bàn tập trung.",
      journeyLumiRGBFuture: "Hỗ trợ nhiều thương hiệu phần cứng hơn, hiệu ứng ánh sáng bổ sung và tính năng đồng bộ game.",
      journeyALARMEIdea: "Một ứng dụng báo thức biến việc thức dậy thành một thói quen học tiếng Anh hàng ngày.",
      journeyALARMEProblem: "Nhiều người học tiếng Anh ở Việt Nam muốn luyện tập hàng ngày nhưng khó duy trì thói quen đều đặn.",
      journeyALARMETech: "Flutter được chọn vì khả năng đa nền tảng và trải nghiệm di động mượt mà.",
      journeyALARMEChallenge: "Chạy báo thức nền đáng tin cậy và phát âm thanh trên Android mà không hao pin quá mức.",
      journeyALARMECompleted: "Tính năng báo thức, thẻ học tiếng Anh và giao diện di động sạch sẽ.",
      journeyALARMEFuture: "Nhiều loại bài học hơn, theo dõi tiến độ và con đường học tập cá nhân hóa.",
      visionHeading: "Tầm nhìn tương lai",
      visionLead: "Hướng tới tương lai tiếp theo.",
      currentProduct: "Sản phẩm hiện tại",
      developmentVision: "Tầm nhìn phát triển",
      futureRoadmap: "Lộ trình tương lai",
      lumiVision: "Phát triển LumirRGB thành nền tảng quản lý và tùy chỉnh thiết bị ngoại vi từ nhiều thương hiệu ở một nơi.",
      lumiNearTerm: "Mục tiêu phát triển gần",
      lumiKeyboard: "Hỗ trợ tùy chỉnh bàn phím",
      lumiMouse: "Hỗ trợ tùy chỉnh chuột",
      lumiDpi: "Điều chỉnh DPI của chuột",
      lumiLighting: "Điều chỉnh ánh sáng RGB cho chuột và bàn phím",
      lumiBrands: "Mở rộng tương thích với nhiều thương hiệu thiết bị",
      lumiLongTerm: "Tầm nhìn dài hạn",
      lumiFutureBrands: "Hỗ trợ tất cả các thương hiệu bàn phím và chuột tương thích, kể cả thương hiệu đến từ Trung Quốc",
      lumiUnlimited: "Không giới hạn thương hiệu nào, dù nổi tiếng hay phổ biến",
      lumiIdeas: "Tiếp tục khám phá ý tưởng mới sau khi hoàn thành mục tiêu ban đầu",
      lumiUIXI: "Liên tục cải thiện tính năng, công nghệ và thiết kế UX/UI",
      lumiShineMessage: "LumirLab Studio — Chúng tôi đến để tỏa sáng.",
      alarmShineMessage: "LumirLab Studio — Chúng tôi đến để tỏa sáng.",
      alarmMultilingual: "Định hướng phát triển 01 — Học đa ngôn ngữ",
      alarmMultilingualDesc: "Mở rộng ứng dụng để phục vụ người học từ nhiều quốc gia và nhiều cặp ngôn ngữ — người Việt học tiếng Anh, người Nhật học tiếng Anh, người Việt học tiếng Nhật, và người nói tiếng Anh học các ngôn ngữ khác.",
      alarmCalendar: "Định hướng phát triển 02 — Lịch thông minh & Nhắc nhở",
      alarmCalendarDesc: "Xây dựng lịch để theo dõi những thời hạn quan trọng: subscription sắp gia hạn, bảo hành sắp hết hạn, dịch vụ định kỳ và giấy tờ có ngày hết hạn.",
      alarmCamera: "Định hướng phát triển 03 — Camera Scan & Nhận diện thông tin thông minh",
      alarmCameraDesc: "Thêm quét camera trong app để nhận diện tên sản phẩm, tên dịch vụ, ngày mua và ngày gia hạn/hết hạn, sau đó tạo sự kiện lịch và nhắc nhở sau khi người dùng xác nhận.",
      alarmVision: "Phát triển ALARME từ ứng dụng học tiếng Anh thành công cụ học đa ngôn ngữ và trợ lý quản lý cuộc sống.",
      sharedPhilosophy: "Triết lý phát triển chung",
      sharedPhilosophyDesc: "Chúng tôi đến để tỏa sáng — liên tục khám phá, thử nghiệm và phát triển tính năng, công nghệ, UX và thiết kế dựa trên nhu cầu thực tế và mục tiêu phát triển mới.",
      shineMessage: "LumirLab Studio — Chúng tôi đến để tỏa sáng.",
    },
  };

  function setYear() {
    document.querySelectorAll("[data-year]").forEach(function (element) {
      element.textContent = String(new Date().getFullYear());
    });
  }

  function initHeader() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");

    if (!header) {
      return;
    }

    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (!toggle || !nav) {
      return;
    }

    var setOpen = function (open) {
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };

    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    var desktop = window.matchMedia("(min-width: 861px)");
    var handleBreakpoint = function (event) {
      if (event.matches) {
        setOpen(false);
      }
    };

    if (desktop.addEventListener) {
      desktop.addEventListener("change", handleBreakpoint);
    } else if (desktop.addListener) {
      desktop.addListener(handleBreakpoint);
    }
  }

  function initI18n() {
    var STORAGE_KEY = "lumirlab-lang";
    var current = localStorage.getItem(STORAGE_KEY) || "en";

    root.lang = current;

    function applyLang(lang) {
      var trans = I18N[lang];
      if (!trans) {
        return;
      }

      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var key = el.getAttribute("data-i18n");
        if (trans[key]) {
          el.textContent = trans[key];
        }
      });

      document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
        var key = el.getAttribute("data-i18n-html");
        if (trans[key]) {
          el.innerHTML = trans[key];
        }
      });

      document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
        var key = el.getAttribute("data-i18n-placeholder");
        if (trans[key]) {
          el.placeholder = trans[key];
        }
      });

      document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
        var key = el.getAttribute("data-i18n-title");
        if (trans[key]) {
          el.title = trans[key];
        }
      });

      var titleEl = document.querySelector("title[data-i18n-title]");
      if (titleEl && trans[titleEl.getAttribute("data-i18n-title")]) {
        document.title = trans[titleEl.getAttribute("data-i18n-title")];
      }

      var metaDesc = document.querySelector('meta[name="description"][data-i18n-meta]');
      if (metaDesc && trans[metaDesc.getAttribute("data-i18n-meta")]) {
        metaDesc.content = trans[metaDesc.getAttribute("data-i18n-meta")];
      }

      document.querySelectorAll("img[data-i18n-src-en], img[data-i18n-src-vi]").forEach(function (img) {
        var src = lang === "vi" && img.getAttribute("data-i18n-src-vi")
          ? img.getAttribute("data-i18n-src-vi")
          : img.getAttribute("data-i18n-src-en");
        if (src) {
          img.src = src;
        }
      });

      root.lang = lang;
      localStorage.setItem(STORAGE_KEY, lang);
      updateLangSwitcher(lang);
    }

    function updateLangSwitcher(lang) {
      document.querySelectorAll(".lang-item").forEach(function (item) {
        item.classList.toggle("active", item.getAttribute("data-lang") === lang);
      });
    }

    var switcher = document.querySelector(".lang-switch");
    if (switcher) {
      switcher.addEventListener("click", function (event) {
        var item = event.target.closest(".lang-item");
        if (!item) {
          return;
        }
        var lang = item.getAttribute("data-lang");
        if (lang && lang !== current) {
          current = lang;
          applyLang(lang);
        }
      });
    }

    applyLang(current);
  }

  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!items.length) {
      return;
    }

    if (!("IntersectionObserver" in window) || reducedMotion.matches) {
      root.classList.add("js");
      items.forEach(function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    root.classList.add("has-reveal");

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  function initTheme() {
    var button = document.getElementById("th");
    if (!button) return;
    button.addEventListener("click", function () {
      var next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      try { localStorage.setItem("lumirlab-theme", next); } catch (e) {}
    });
  }

  function initPortal() {
    if (reducedMotion.matches) return;
    var KEY = "lumirlab-portal", leaving = false;

    function portal(kind, x, y) {
      var el = document.createElement("div");
      el.className = "portal portal--" + kind;
      el.setAttribute("aria-hidden", "true");
      el.style.setProperty("--x", x + "px");
      el.style.setProperty("--y", y + "px");
      document.body.appendChild(el);
      return el;
    }

    try {
      var arrived = sessionStorage.getItem(KEY);
      if (arrived) {
        sessionStorage.removeItem(KEY);
        var out = portal(arrived, innerWidth / 2, innerHeight / 2);
        out.classList.add("portal--out");
        out.addEventListener("animationend", function (e) { if (e.target === out) out.remove(); });
      }
    } catch (e) {}

    document.addEventListener("click", function (event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      var hit = event.target.closest(".project-link, .project-visual, .next-project a");
      if (!hit) return;
      var card = hit.closest(".project-feature");
      var link = hit.matches("a") ? hit : card && card.querySelector(".project-link");
      if (!link) return;
      event.preventDefault();
      if (leaving) return;
      leaving = true;
      var kind = /lumirgb/.test(link.getAttribute("href")) ? "rgb" : "dawn";
      var box = (card ? card.querySelector(".project-visual") : link).getBoundingClientRect();
      var x = box.left + box.width / 2, y = box.top + box.height / 2;
      var dive = window.lumirDive ? 420 : 0;
      if (dive) window.lumirDive(x, y);
      setTimeout(function () {
        portal(kind, x, y);
        try { sessionStorage.setItem(KEY, kind); } catch (e) {}
        setTimeout(function () { location.href = link.href; }, 650);
      }, dive);
    });

    window.addEventListener("pageshow", function (event) {
      if (!event.persisted) return;
      leaving = false;
      document.querySelectorAll(".portal").forEach(function (el) { el.remove(); });
      try { sessionStorage.removeItem(KEY); } catch (e) {}
      if (window.lumirDive) window.lumirDive(null);
    });
  }

  function init() {
    initPortal();
    initTheme();
    setYear();
    initHeader();
    initI18n();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
