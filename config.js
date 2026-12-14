// ===== إعداد اللقاء =====
// الصق هنا رابط تطبيق Google Apps Script بعد نشره (انظر ملف README.md).
// إذا بقي فارغاً تعمل الصفحات في «وضع التجربة»: يحل المعلم الأنشطة ويرى نتيجته، لكن لا يُحفظ شيء.
window.LIQAA_CONFIG = {
  // رابط الموقع على GitHub Pages: تُبنى منه كل رموز QR مهما كان مكان فتح العرض
  SITE_URL: "https://maldhafar-tech.github.io/hissati/",
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbybRzCSBhw_KpOpZ2_KA-LPbZ7jDEsLt86a-A1S4HUSc1QJa2iMFZhqfQX5slPNCrfF/exec",
  TITLE: "الحصة المتميزة",
  EDU_ADMIN: "الإدارة العامة للتعليم بالأحساء",
  PROVIDER: "منصور إبراهيم عبداللطيف الظفر",
  SCHOOLS: [
    "متوسطة اليعقوبي",
    "ابتدائية الهداية",
    "متوسطة الإمام البيهقي",
    "متوسطة الأصمعي",
    "ابتدائية المقدام",
    "ابتدائية الإمام الطبري"
  ],
  REFRESH_SECONDS: 5,
  // مزامنة صفحة المشارك مع العرض: غيّر الرمز إلى كلمة خاصة بك، وضع الكلمة نفسها في apps-script.gs
  SYNC_KEY: "hissati-80f075eb",
  SYNC_SECONDS: 3
};
