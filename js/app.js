  let selectedType = "url";
  function generateQR() {
    const inputValue = document.getElementById("mainInput").value.trim();
    const error = document.getElementById("error");
    const qrCard = document.querySelector(".qr-card");

    error.innerText = "";

    if (inputValue === "") {
      error.innerText = "Please fill the field!";
      return;
    }

    let finalData = selectedType === "email"
      ? "mailto:" + inputValue
      : inputValue;

    const qr = document.getElementById("qrcode");
    const skeleton = document.getElementById("skeleton");
    const note = document.getElementById("note");
    const downloadWrapper = document.getElementById("downloadWrapper");

    qr.innerHTML = "";
    qr.style.display = "none";
    note.style.display = "none";
    downloadWrapper.style.display = "none";

    qrCard.classList.add("has-result");


    skeleton.style.display = "block";

    setTimeout(() => {
      skeleton.style.display = "none";
      qr.style.display = "inline-block";
      downloadWrapper.style.display = "block";

      new QRCode(qr, {
        text: finalData,
        width: 200,
        height: 200
      });

    }, 800);
  }

  function selectType(type) {
    selectedType = type;

    const input = document.getElementById("mainInput");
    const btnURL = document.getElementById("btnURL");
    const btnEmail = document.getElementById("btnEmail");
    const icon = document.getElementById("inputIcon");

    if (type === "url") {
      input.placeholder = "https://example.com";
      input.type = "text";
      icon.className = "bx bx-link";

      btnURL.classList.add("active");
      btnEmail.classList.remove("active");

    } else {
      input.placeholder = "email@gmail.com";
      input.type = "email";
      icon.className = "bx bx-envelope";

      btnEmail.classList.add("active");
      btnURL.classList.remove("active");
    }
  }

  function downloadQR(type) {
    const qrImg = document.querySelector("#qrcode img");

    if (!qrImg) {
      alert("QR belum dibuat!");
      return;
    }

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const img = new Image();
    img.src = qrImg.src;

    img.onload = function () {
      canvas.width = img.width;
      canvas.height = img.height;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.drawImage(img, 0, 0);

      const link = document.createElement("a");

      if (type === "png") {
        link.download = "qrcode.png";
        link.href = canvas.toDataURL("image/png");
      } else {
        link.download = "qrcode.jpg";
        link.href = canvas.toDataURL("image/jpeg", 0.95);
      }

      link.click();
    };
  }

  document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", function () {
      document.querySelectorAll(".nav-menu a")
        .forEach(l => l.classList.remove("active"));
      this.classList.add("active");
    });
  });
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      e.preventDefault();

      const target = document.querySelector(this.getAttribute("href"));

      target.scrollIntoView({
        behavior: "smooth"
      });
    });
  });

  // LANGUAGE / BAHASA
 const translations = {
  en: {
    navHome: "Home",
    navAbout: "About",
    navContact: "Contact",

    title: "Create QR Code",
    in: "in",
    subtitle: "Seconds",
    desc: "Generate QR codes for URL or Email instantly, fast, easy, and completely free!",
    btn: "Generate QR Code",
    note: "QR Code will appear here after generation",

    about: "About Us",
    aboutHeading: "We help you create QR codes easily",
    aboutDesc: "Q-CodeX is a simple and fast QR Code generator designed to help users create QR codes instantly. With a clean interface and powerful features, you can generate QR codes for URLs or Emails in seconds without any hassle.",
    footerPlatform: "Platform",
    footerCompany: "Company",
    footerResources: "Resources"
  },

  id: {
    navHome: "Beranda",
    navAbout: "Tentang",
    navContact: "Kontak",

    title: "Buat QR Code",
    in: "dalam",
    subtitle: "Hitungan Detik",
    desc: "Buat QR code untuk URL atau Email dengan cepat, mudah, dan gratis!",
    btn: "Buat QR Code",
    note: "QR Code akan muncul di sini setelah dibuat",

    about: "Tentang Kami",
    aboutHeading: "Kami membantu Anda membuat QR code dengan mudah",
    aboutDesc: "Q-CodeX adalah generator QR Code yang sederhana dan cepat, dirancang untuk membantu pengguna membuat QR code secara instan. Dengan tampilan yang bersih dan fitur yang powerful, Anda dapat membuat QR code untuk URL atau Email dalam hitungan detik tanpa ribet.",
    footerPlatform: "Platform",
    footerCompany: "Perusahaan",
    footerResources: "Sumber"
  }
};

  function toggleLangMenu() {
    const menu = document.getElementById("langMenu");

    if (menu.style.display === "block") {
      menu.style.display = "none";
    } else {
      menu.style.display = "block";
    }
  }

  function setLanguage(lang) {
  const t = translations[lang];

  // BAGIAN NAVBAR
  document.getElementById("navHome").innerText = t.navHome;
  document.getElementById("navAbout").innerText = t.navAbout;
  document.getElementById("navContact").innerText = t.navContact;

  //  BAGIAN HOME
  document.getElementById("titleText").innerText = t.title;
  document.getElementById("inText").innerText = t.in;
  document.getElementById("subtitleText").innerText = t.subtitle;
  document.getElementById("descText").innerText = t.desc;
  document.getElementById("generateBtn").innerHTML =
    '<i class="bx bx-qr-scan"></i> ' + t.btn;
  document.getElementById("noteText").innerText = t.note;

  // BAGIAN ABOUT
  document.getElementById("aboutTitle").innerText = t.about;
  document.getElementById("aboutHeading").innerText = t.aboutHeading;
  document.getElementById("aboutDesc").innerText = t.aboutDesc;

  // BAGIAN FOOTER
  document.getElementById("footerPlatform").innerText = t.footerPlatform;
  document.getElementById("footerCompany").innerText = t.footerCompany;
  document.getElementById("footerResources").innerText = t.footerResources;

  // BAGIAN LANG LABEL
  document.getElementById("currentLang").innerText = lang.toUpperCase();

  localStorage.setItem("lang", lang);
  document.getElementById("langMenu").style.display = "none";

    localStorage.setItem("lang", lang);
  }

  window.addEventListener("DOMContentLoaded", () => {
    const savedLang = localStorage.getItem("lang") || "en";
    setLanguage(savedLang);
  });