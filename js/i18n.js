const translations = {
  en: {
    "nav.home": "Home",
    "nav.news": "News",
    "nav.calendar": "Calendar",
    "nav.results": "Results",
    "nav.sports": "Sports",
    "nav.fasu": "FASU",
    "nav.education": "Education",
    "nav.programmes": "Programmes",
    "nav.contact": "Contact",
    "footer.desc": "Algerian University Sports Federation",
    "footer.copyright": "Algerian University Sports Federation",
    "footer.nav_title": "Navigation",
    "footer.fed_title": "The Federation",
    "footer.support_title": "Support",
    "footer.organizers": "For Organizers",
    "footer.universities": "For Universities",
    "footer.media": "For Media",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Use",
    "nav.admin": "Admin",
    "nav.admin.settings": "Settings",
    "contact.title": "Contact Us",
    "contact.email": "Email Address",
    "contact.fax": "Fax Number",
    "contact.location": "Location",
    "contact.footer_header": "Contact Us",
    "hero.title1": "Algerian Federation",
    "hero.title2": "Excellence",
    "hero.cta": "Explore Sports",
    "stats.univ": "Universities",
    "stats.students": "Student Athletes",
    "stats.sports": "Sports",
    "stats.comps": "Competitions",
    "reg.nav": "Register",
    "reg.title": "Student Athlete Registration",
    "reg.desc": "Join the Algerian University Sports Federation. Please fill out the form below.",
    "reg.name": "Full Name (Arabic)",
    "reg.latin_name": "Full Name (Latin)",
    "reg.email": "Email Address",
    "reg.phone": "Phone Number",
    "reg.id": "Student ID Number",
    "reg.nin": "National ID Number (NIN)",
    "reg.dob": "Date of Birth",
    "reg.pob": "Place of Birth",
    "reg.univ": "University",
    "reg.sport": "Chosen Sport",
    "reg.sport_other": "Enter Sport Name",
    "reg.submit": "Submit Registration",
    "reg.success": "Registration Successful!",
    "reg.success_desc": "Your application has been received. Our team will contact you soon."
  },
  ar: {
    "nav.home": "الرئيسية",
    "nav.news": "الأخبار",
    "nav.calendar": "الرزنامة",
    "nav.results": "النتائج",
    "nav.sports": "الرياضات",
    "nav.fasu": "الإتحادية",
    "nav.education": "التعليم",
    "nav.programmes": "البرامج",
    "nav.contact": "اتصل بنا",
    "footer.desc": "الاتحادية الجزائرية للرياضة الجامعية",
    "footer.copyright": "الاتحادية الجزائرية للرياضة الجامعية",
    "footer.nav_title": "تصفح الموقع",
    "footer.fed_title": "الإتحادية",
    "footer.support_title": "الدعم",
    "footer.organizers": "للمنظمين",
    "footer.universities": "للجامعات",
    "footer.media": "لوسائل الإعلام",
    "footer.privacy": "إشعار الخصوصية",
    "footer.terms": "شروط الاستخدام",
    "nav.admin": "لوحة التحكم",
    "contact.title": "تواصل معنا",
    "contact.email": "البريد الإلكتروني",
    "contact.fax": "الفاكس",
    "contact.location": "المقر",
    "contact.footer_header": "اتصل بنا",
    "hero.title1": "الاتحادية الجزائرية",
    "hero.title2": "نحو التميز",
    "hero.cta": "اكتشف الرياضات",
    "stats.univ": "جامعات",
    "stats.students": "طالب رياضي",
    "stats.sports": "رياضات",
    "stats.comps": "منافسات",
    "reg.nav": "استمارة التسجيل",
    "reg.title": "استمارة تسجيل الطلاب الرياضيين",
    "reg.desc": "انضم إلى الاتحادية الجزائرية للرياضة الجامعية. يرجى ملء الاستمارة أدناه.",
    "reg.name": "الاسم الكامل (بالعربية)",
    "reg.latin_name": "الاسم الكامل (باللاتينية)",
    "reg.email": "البريد الإلكتروني",
    "reg.phone": "رقم الهاتف",
    "reg.id": "رقم بطاقة الطالب",
    "reg.nin": "رقم التعريف الوطني (NIN)",
    "reg.dob": "تاريخ الميلاد",
    "reg.pob": "مكان الميلاد",
    "reg.univ": "الجامعة",
    "reg.sport": "الرياضة المختارة",
    "reg.sport_other": "اكتب اسم الرياضة",
    "reg.submit": "إرسال الطلب",
    "reg.success": "تم التسجيل بنجاح!",
    "reg.success_desc": "لقد تلقينا طلبك. سيقوم فريقنا بالتواصل معك قريباً."
  }
};

class I18n {
  constructor() {
    this.currentLang = localStorage.getItem('fasu_lang') || 'ar';
    this.applyLang();
  }

  toggleLang() {
    this.currentLang = this.currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('fasu_lang', this.currentLang);
    this.applyLang();
    
    // Force the router to re-render the current view with the new language data
    window.dispatchEvent(new CustomEvent('dataUpdate'));
  }

  applyLang() {
    document.documentElement.lang = this.currentLang;
    document.documentElement.dir = this.currentLang === 'ar' ? 'rtl' : 'ltr';
    const toggleBtn = document.getElementById('langToggle');
    if (toggleBtn) {
      toggleBtn.innerText = this.currentLang === 'ar' ? 'EN' : 'AR';
    }
    this.translateDOM();
  }

  translateDOM(container = document) {
    const elements = container.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[this.currentLang][key]) {
        if(el.tagName === 'INPUT' && el.type === 'placeholder') {
          el.placeholder = translations[this.currentLang][key];
        } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
           // Skip direct text insertion for inputs
        } else {
          el.innerText = translations[this.currentLang][key];
        }
      }
    });
  }

  get(key) {
    return translations[this.currentLang][key] || key;
  }
}

window.I18nManager = new I18n();
