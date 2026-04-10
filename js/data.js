/**
 * FASU Data Manager
 * Handles site content persistence and state.
 * Currently uses localStorage, structured for easy Firebase migration.
 */

const DEFAULT_DATA = {
  hero: {
    ar: {
      title1: "الاتحادية الجزائرية",
      title2: "للرياضة الجامعية",
      subtitle: "المنصة الرسمية والوحيدة للرياضة الجامعية في الجزائر، تمثل التميز والتألق للطلبة الرياضيين.",
      cta: "اكتشف الرياضات"
    },
    en: {
      title1: "Algerian Federation",
      title2: "of University Sports",
      subtitle: "The official platform for Algerian university sports, promoting excellence and athletic achievement among students.",
      cta: "Explore Sports"
    }
  },
  stats: [
    { id: 'univ', target: 106, label: "stats.univ" },
    { id: 'students', target: 12500, label: "stats.students" },
    { id: 'sports', target: 24, label: "stats.sports" },
    { id: 'comps', target: 45, label: "stats.comps" }
  ],
  news: [
    {
      id: 1,
      date: "Oct 15, 2026",
      title: "نهائي البطولة الوطنية الجامعية لكرة القدم",
      desc: "شهد نهائي ختام منافسات كرة القدم الجامعية إثارة كبيرة وحضوراً جمعاً غفيراً في الملعب الأولمبي.",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800"
    },
    {
      id: 2,
      date: "Oct 12, 2026",
      title: "انطلاق بطولة ألعاب القوى",
      desc: "أكثر من 500 طالب رياضي اجتمعوا في العاصمة لخوض غمار منافسات المضمار والميدان.",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800"
    },
    {
      id: 3,
      date: "Oct 08, 2026",
      title: "تدشين قاعات رياضية جديدة",
      desc: "تم افتتاح ثلاث مرافق رياضية متعددة الاختصاصات في جامعات الغرب الجزائري لتعزيز الممارسة الرياضية.",
      image: "https://images.unsplash.com/photo-1574629810360-7efbb19f45ea?auto=format&fit=crop&w=800"
    }
  ],
  events: [],
  results: [],
  pages: {
    fasu: {
      ar: { title: "عن الإتحادية", content: "الاتحادية الجزائرية للرياضة الجامعية هي الهيئة الرسمية المسيرة للأنشطة الرياضية في الوسط الجامعي..." },
      en: { title: "About Federation", content: "The Algerian University Sports Federation is the official body managing sports activities within the university community..." }
    },
    education: {
      ar: { title: "التعليم والتدريب", content: "نسعى لتطوير المهارات الرياضية والقيادية لطلابنا من خلال برامج تعليمية متخصصة..." },
      en: { title: "Education & Training", content: "We strive to develop the athletic and leadership skills of our students through specialized educational programs..." }
    },
    programmes: {
      ar: { title: "البرامج والفعاليات", content: "تتضمن برامجنا بطولات وطنية، أيام دراسية، وفعاليات تنشيطية في مختلف الجامعات..." },
      en: { title: "Programmes & Events", content: "Our programs include national championships, study days, and recreational events across various universities..." }
    }
  },
  registrations: [],
  settings: {
    contact: {
      email: "contactefasu@gmail.com",
      phone: "+213 21 00 00 00",
      fax: "+213 21 00 00 01",
      location_ar: "الجزائر العاصمة، الجزائر",
      location_en: "Algiers, Algeria"
    },
    social: {
      facebook: "https://www.facebook.com/share/17Eiu3C7rS/?mibextid=wwXIfr",
      twitter: "",
      instagram: "",
      youtube: "",
      linkedin: "",
      tiktok: ""
    },
    legal: {
      privacy_ar: "هذه هي سياسة الخصوصية الرسمية لـ الاتحادية الجزائرية للرياضة الجامعية. نحن نحترم خصوصيتك ونحمي بياناتك.",
      privacy_en: "This is the official Privacy Policy of the Algerian University Sports Federation. We respect your privacy.",
      terms_ar: "باستخدامك لهذا الموقع، فإنك توافق على الالتزام بشروط الاستخدام الخاصة بنا...",
      terms_en: "By using this site, you agree to comply with our Terms of Use..."
    }
  }
};

class DataManager {
  constructor() {
    this.storageKey = 'fasu_site_data_v5'; // Bumped for Site Info CMS
    this.data = this.load();
  }

  load() {
    const saved = localStorage.getItem(this.storageKey);
    if (!saved) return JSON.parse(JSON.stringify(DEFAULT_DATA));
    
    // Safety Merge: Ensures new keys (like pages/events) exist even if using old saved data
    const parsed = JSON.parse(saved);
    const merged = { ...JSON.parse(JSON.stringify(DEFAULT_DATA)), ...parsed };
    
    // Deep Merge Settings to prevent undefined errors in Admin Panel
    if (parsed.settings) {
      merged.settings = { ...JSON.parse(JSON.stringify(DEFAULT_DATA.settings)), ...parsed.settings };
      if (parsed.settings.contact) merged.settings.contact = { ...DEFAULT_DATA.settings.contact, ...parsed.settings.contact };
      if (parsed.settings.social) merged.settings.social = { ...DEFAULT_DATA.settings.social, ...parsed.settings.social };
      if (parsed.settings.legal) merged.settings.legal = { ...DEFAULT_DATA.settings.legal, ...parsed.settings.legal };
    }
    
    // Auto-migration for user's requested social link override (so they don't have to clear cache)
    if (merged.settings.social.facebook === "https://facebook.com/fasu") {
      merged.settings.social.facebook = "https://www.facebook.com/share/17Eiu3C7rS/?mibextid=wwXIfr";
    }
    if (merged.settings.social.twitter === "https://twitter.com/fasu") merged.settings.social.twitter = "";
    if (merged.settings.social.instagram === "https://instagram.com/fasu") merged.settings.social.instagram = "";
    
    return merged;
  }

  save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.data));
    window.dispatchEvent(new CustomEvent('dataUpdate'));
  }

  // Hero management
  updateHero(lang, newData) {
    if (!this.data.hero[lang]) this.data.hero[lang] = {};
    this.data.hero[lang] = { ...this.data.hero[lang], ...newData };
    this.save();
  }

  // Stats management
  updateStat(id, target) {
    const stat = this.data.stats.find(s => s.id === id);
    if (stat) {
      stat.target = parseInt(target);
      this.save();
    }
  }

  // News management
  addNews(article) {
    const newArticle = {
      id: Date.now(),
      ...article
    };
    this.data.news.unshift(newArticle);
    this.save();
  }

  deleteNews(id) {
    this.data.news = this.data.news.filter(n => n.id !== id);
    this.save();
  }

  updateNews(id, updatedData) {
    const index = this.data.news.findIndex(n => n.id === id);
    if (index !== -1) {
      this.data.news[index] = { ...this.data.news[index], ...updatedData };
      this.save();
    }
  }

  // Registration management
  addRegistration(regData) {
    const newReg = {
      id: Date.now(),
      submittedAt: new Date().toLocaleString(),
      ...regData
    };
    this.data.registrations.unshift(newReg);
    this.save();
    return true;
  }

  deleteRegistration(id) {
    this.data.registrations = this.data.registrations.filter(r => r.id !== id);
    this.save();
  }

  // Generic Page management
  updatePage(pageId, lang, newData) {
    if (!this.data.pages[pageId]) return;
    this.data.pages[pageId][lang] = { ...this.data.pages[pageId][lang], ...newData };
    this.save();
  }

  // Event management
  addEvent(eventData) {
    const newEvent = { id: Date.now(), ...eventData };
    this.data.events.unshift(newEvent);
    this.save();
  }

  deleteEvent(id) {
    this.data.events = this.data.events.filter(e => e.id !== id);
    this.save();
  }

  // Result management
  addResult(resultData) {
    const newResult = { id: Date.now(), ...resultData };
    this.data.results.unshift(newResult);
    this.save();
  }

  deleteResult(id) {
    this.data.results = this.data.results.filter(r => r.id !== id);
    this.save();
  }

  updateSettings(section, key, value) {
    if (!this.data.settings[section]) this.data.settings[section] = {};
    this.data.settings[section][key] = value;
    this.save();
  }

  reset() {
    if (confirm("Are you sure you want to reset all site data to defaults?")) {
      localStorage.removeItem(this.storageKey);
      location.reload();
    }
  }
}

window.SiteData = new DataManager();
