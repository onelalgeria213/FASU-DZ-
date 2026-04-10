const SPORTS_DATABASE = [
  { en: "3x3 Basketball", ar: "كرة السلة 3x3" },
  { en: "3x3 Wheelchair Basketball", ar: "كرة السلة على الكراسي المتحركة 3x3" },
  { en: "Alpine Skiing", ar: "التزلج الألبي" },
  { en: "American Football", ar: "كرة القدم الأمريكية" },
  { en: "Archery", ar: "الرماية بالقوس" },
  { en: "Armwrestling", ar: "مصارعة الذراعين" },
  { en: "Artistic Gymnastics", ar: "الجمباز الفني" },
  { en: "Athletics", ar: "ألعاب القوى" },
  { en: "Badminton", ar: "الريشة الطائرة" },
  { en: "Bandy", ar: "الباندي" },
  { en: "Baseball & Softball", ar: "البيسبول والسوفتبول" },
  { en: "Basketball", ar: "كرة السلة" },
  { en: "Beach Volleyball", ar: "الكرة الطائرة الشاطئية" },
  { en: "Biathlon", ar: "البياتلون" },
  { en: "Bodybuilding & Fitness", ar: "كمال الأجسام واللياقة البدنية" },
  { en: "Boxing", ar: "الملاكمة" },
  { en: "Bridge", ar: "البريدج" },
  { en: "Canoe Sports", ar: "رياضة الكانو" },
  { en: "Cheerleading", ar: "التشجيع الرياضي" },
  { en: "Chess", ar: "الشطرنج" },
  { en: "Cross Country", ar: "العدو الريفي" },
  { en: "Cross Country Skiing", ar: "تزلج المسافات الطويلة" },
  { en: "Curling", ar: "الكيرلنج" },
  { en: "Cycling", ar: "ركوب الدراجات" },
  { en: "Dance Sport", ar: "الرقص الرياضي" },
  { en: "Diving", ar: "الغطس" },
  { en: "E-Sports", ar: "الرياضات الإلكترونية" },
  { en: "Equestrian", ar: "الفروسية" },
  { en: "Fencing", ar: "المبارزة" },
  { en: "Figure Skating", ar: "التزلج الفني على الجليد" },
  { en: "Finswimming", ar: "السباحة بالزعانف" },
  { en: "Floorball", ar: "فلوربول" },
  { en: "Flying Disc", ar: "القرص الطائر" },
  { en: "Football", ar: "كرة القدم" },
  { en: "Freestyle & Freeski", ar: "التزلج الحر" },
  { en: "Futsal", ar: "كرة القدم داخل القاعة" },
  { en: "Golf", ar: "الغولف" },
  { en: "Handball", ar: "كرة اليد" },
  { en: "Hockey", ar: "الهوكي" },
  { en: "Ice Hockey", ar: "هوكي الجليد" },
  { en: "Ju-Jitsu", ar: "جو جيتسو" },
  { en: "Judo", ar: "الجودو" },
  { en: "Karate", ar: "الكاراتيه" },
  { en: "Kickboxing", ar: "كيك بوكسينغ" },
  { en: "Korfball", ar: "كورفبال" },
  { en: "Modern Pentathlon", ar: "الخماسي الحديث" },
  { en: "Muaythai", ar: "المواي تاي" },
  { en: "Netball", ar: "نتبول" },
  { en: "Nordic Combined", ar: "التزلج النوردي المزدوج" },
  { en: "Orienteering", ar: "رياضة التوجيه" },
  { en: "Padel", ar: "بادل" },
  { en: "Powerlifting", ar: "القوة البدنية" },
  { en: "Rhythmic Gymnastics", ar: "الجمباز الإيقاعي" },
  { en: "Rowing", ar: "التجديف" },
  { en: "Rugby Sevens", ar: "سباعيات الرغبي" },
  { en: "Sailing", ar: "الإبحار" },
  { en: "Sambo", ar: "السامبو" },
  { en: "Savate", ar: "السافات" },
  { en: "Shooting Sport", ar: "الرماية الرياضية" },
  { en: "Short Track Speed Skating", ar: "التزلج السريع على المسار القصير" },
  { en: "Ski Jumping", ar: "قفز التزلج" },
  { en: "Ski Mountaineering", ar: "تسلق الجبال والتزلج" },
  { en: "Ski Orienteering", ar: "التوجيه بالتزلج" },
  { en: "Snowboard", ar: "التزلج على اللوح" },
  { en: "Speed Skating", ar: "التزلج السريع" },
  { en: "Sport Climbing", ar: "رياضة التسلق" },
  { en: "Squash", ar: "الاسكواش" },
  { en: "Swimming", ar: "السباحة" },
  { en: "Table Tennis", ar: "تنس الطاولة" },
  { en: "Taekwondo", ar: "التايكوندو" },
  { en: "Tennis", ar: "التنس" },
  { en: "Triathlon", ar: "الترياتلون" },
  { en: "Volleyball", ar: "الكرة الطائرة" },
  { en: "Water Polo", ar: "كرة الماء" },
  { en: "Waterski & Wakeboard", ar: "التزلج على الماء" },
  { en: "Weightlifting", ar: "رفع الأثقال" },
  { en: "Windsurfing", ar: "ركوب الأمواج الشراعي" },
  { en: "Woodball", ar: "وودبول" },
  { en: "World Skate Sports", ar: "رياضات التزلج العالمية" },
  { en: "Wrestling", ar: "المصارعة" },
  { en: "Wushu", ar: "الوشو" }
];

const Views = {
  home: () => {
    const data = window.SiteData.data;
    const lang = window.I18nManager.currentLang;
    const hero = data.hero[lang] || data.hero['ar'];
    
    const statsHtml = data.stats.map(s => `
      <div class="card-3d stat-box">
        <div class="stat-num" data-target="${s.target}">0</div>
        <div class="stat-label" data-i18n="${s.label}"></div>
      </div>
    `).join('');

    const newsHtml = data.news.slice(0, 3).map(n => `
      <div class="card-3d">
        <div class="news-img" style="background: url('${n.image}') center/cover"></div>
        <div class="news-date">${n.date}</div>
        <h3 style="margin-top: 10px;">${n.title}</h3>
        <p class="text-muted">${n.desc}</p>
      </div>
    `).join('');

    return `
      <section class="hero-sec" id="home">
        <div class="hero-content">
          <h1>${hero.title1}</h1>
          <h1 style="color: var(--c-primary)">${hero.title2}</h1>
          <p>${hero.subtitle}</p>
          <button class="btn-primary" data-i18n="hero.cta">${hero.cta}</button>
        </div>
      </section>

      <section id="stats">
        <div class="grid-4">${statsHtml}</div>
      </section>
      
      <section id="news-preview">
        <h2 class="sec-title" data-i18n="nav.news">News</h2>
        <div class="grid-3">${newsHtml}</div>
      </section>

      <section id="home-contact" style="padding-bottom: 5rem;">
        <h2 class="sec-title" data-i18n="contact.title">Contact Us</h2>
        <div class="grid-3">
          <div class="card-3d contact-card">
            <i class="fa-solid fa-envelope" style="font-size: 2.5rem; color: var(--c-primary); margin-bottom: 1rem;"></i>
            <h3 data-i18n="contact.email">Email</h3>
            <p style="font-size: 1.1rem; font-weight: 600;">${data.settings?.contact?.email || ''}</p>
          </div>
          <div class="card-3d contact-card">
            <i class="fa-solid fa-phone" style="font-size: 2.5rem; color: var(--c-primary); margin-bottom: 1rem;"></i>
            <h3 data-i18n="contact.phone">Phone</h3>
            <p style="font-size: 1.1rem; font-weight: 600;">${data.settings?.contact?.phone || ''}</p>
          </div>
          <div class="card-3d contact-card">
            <i class="fa-solid fa-location-dot" style="font-size: 2.5rem; color: var(--c-primary); margin-bottom: 1rem;"></i>
            <h3 data-i18n="contact.location">Location</h3>
            <p style="font-size: 1.1rem; font-weight: 600;">${lang === 'ar' ? (data.settings?.contact?.location_ar || '') : (data.settings?.contact?.location_en || '')}</p>
          </div>
        </div>
      </section>
    `;
  },
  
  news: () => {
    const data = window.SiteData.data;
    const newsHtml = data.news.map(n => `
      <div class="card-3d">
        <div class="news-img" style="background: url('${n.image}') center/cover"></div>
        <div class="news-date">${n.date}</div>
        <h3 style="margin-top: 10px;">${n.title}</h3>
        <p class="text-muted">${n.desc}</p>
      </div>
    `).join('');

    return `
      <section id="news-page" style="padding-top: 8rem;">
        <h2 class="sec-title" data-i18n="nav.news">News</h2>
        <div class="grid-3">${newsHtml}</div>
      </section>
    `;
  },

  register: () => `
    <section id="register-page" style="padding-top: 8rem; max-width: 800px;">
      <h2 class="sec-title" data-i18n="reg.title"></h2>
      <p style="text-align: center; margin-bottom: 3rem;" data-i18n="reg.desc"></p>
      
      <div class="card-3d registration-card">
        <form id="athleteRegForm" onsubmit="handleRegistrationSubmit(event)">
          <div class="form-grid">
            <div class="form-group">
              <label data-i18n="reg.name"></label>
              <input type="text" id="reg-name" required placeholder="...">
            </div>
            <div class="form-group">
              <label data-i18n="reg.latin_name"></label>
              <input type="text" id="reg-latin-name" required placeholder="...">
            </div>
            <div class="form-group">
              <label data-i18n="reg.email"></label>
              <input type="email" id="reg-email" required placeholder="...">
            </div>
            <div class="form-group">
              <label data-i18n="reg.phone"></label>
              <input type="tel" id="reg-phone" required placeholder="...">
            </div>
            <div class="form-group">
              <label data-i18n="reg.nin"></label>
              <input type="text" id="reg-nin" required placeholder="...">
            </div>
            <div class="form-group">
              <label data-i18n="reg.dob"></label>
              <input type="date" id="reg-dob" required>
            </div>
            <div class="form-group">
              <label data-i18n="reg.pob"></label>
              <input type="text" id="reg-pob" required placeholder="...">
            </div>
            <div class="form-group">
              <label data-i18n="reg.id"></label>
              <input type="text" id="reg-id" required placeholder="...">
            </div>
            <div class="form-group">
              <label data-i18n="reg.univ"></label>
              <input type="text" id="reg-univ" required placeholder="...">
            </div>
            <div class="form-group" style="grid-column: span 2;">
              <label data-i18n="reg.sport"></label>
              <select id="reg-sport" required onchange="toggleOtherSport(this.value)">
                <option value="Football">Football | كرة القدم</option>
                <option value="Basketball">Basketball | كرة السلة</option>
                <option value="Athletics">Athletics | ألعاب القوى</option>
                <option value="Handball">Handball | كرة اليد</option>
                <option value="Volleyball">Volleyball | الكرة الطائرة</option>
                <option value="Swimming">Swimming | السباحة</option>
                <option value="Other">Other | أخرى</option>
              </select>
            </div>
            <div id="other-sport-group" class="form-group" style="grid-column: span 2; display: none;">
              <label data-i18n="reg.sport_other"></label>
              <input type="text" id="reg-sport-other" placeholder="...">
            </div>
          </div>
          <div style="text-align: center; margin-top: 2rem;">
            <button type="submit" class="btn-primary" style="width: 100%;" data-i18n="reg.submit"></button>
          </div>
        </form>

        <div id="reg-success-msg" style="display: none; text-align: center; padding: 2rem;">
          <i class="fa-solid fa-circle-check" style="font-size: 4rem; color: var(--c-primary); margin-bottom: 1rem;"></i>
          <h3 data-i18n="reg.success"></h3>
          <p data-i18n="reg.success_desc"></p>
          <button class="btn-primary" style="margin-top: 1.5rem;" onclick="window.location.hash='#home'">OK</button>
        </div>
      </div>
    </section>
  `,

  admin: () => {
    const data = window.SiteData.data;
    
    return `
      <section id="admin-page" style="padding-top: 8rem; max-width: 1100px;">
        <h2 class="sec-title">Control Panel | لوحة التحكم</h2>
        
        <div class="admin-grid">
          <div class="admin-sidebar card-3d">
            <button class="admin-tab-btn active" onclick="switchAdminTab('general')">General | عام</button>
            <button class="admin-tab-btn" onclick="switchAdminTab('stats')">Stats | إحصائيات</button>
            <button class="admin-tab-btn" onclick="switchAdminTab('news')">News | الأخبار</button>
            <button class="admin-tab-btn" onclick="switchAdminTab('regs')">Registrations | المسجلون</button>
            <button class="admin-tab-btn" onclick="switchAdminTab('calendar')">Calendar | الرزنامة</button>
            <button class="admin-tab-btn" onclick="switchAdminTab('results')">Results | النتائج</button>
            <button class="admin-tab-btn" onclick="switchAdminTab('fasu')">About | الإتحادية</button>
            <button class="admin-tab-btn" onclick="switchAdminTab('education')">Education | التعليم</button>
            <button class="admin-tab-btn" onclick="switchAdminTab('programmes')">Programmes | البرامج</button>
            <button class="admin-tab-btn" onclick="switchAdminTab('settings')">Settings | الإعدادات</button>
            <hr style="margin: 1rem 0; opacity: 0.1;">
            <button class="admin-tab-btn danger" onclick="window.SiteData.reset()">Reset | إعادة ضبط</button>
          </div>

          <div class="admin-main card-3d">
            
            <div id="tab-general" class="admin-tab-content active">
              <h3>Bilingual Hero Section | الواجهة ثنائية اللغة</h3>
              <div class="admin-lang-split">
                <div class="admin-lang-col">
                  <h4>Arabic (العربية)</h4>
                  <div class="form-group"><label>Title 1</label><input type="text" id="hero-ar-t1" value="${data.hero.ar.title1}"></div>
                  <div class="form-group"><label>Title 2</label><input type="text" id="hero-ar-t2" value="${data.hero.ar.title2}"></div>
                  <div class="form-group"><label>Description</label><textarea id="hero-ar-sub">${data.hero.ar.subtitle}</textarea></div>
                </div>
                <div class="admin-lang-col">
                  <h4>English (الإنجليزية)</h4>
                  <div class="form-group"><label>Title 1</label><input type="text" id="hero-en-t1" value="${data.hero.en.title1}"></div>
                  <div class="form-group"><label>Title 2</label><input type="text" id="hero-en-t2" value="${data.hero.en.title2}"></div>
                  <div class="form-group"><label>Description</label><textarea id="hero-en-sub">${data.hero.en.subtitle}</textarea></div>
                </div>
              </div>
              <button class="btn-primary" onclick="saveAdminGeneral()">Save All Languages</button>
            </div>

            <div id="tab-stats" class="admin-tab-content">
              <h3>Statistics</h3>
              ${data.stats.map(s => `
                <div class="form-group">
                  <label data-i18n="${s.label}"></label>
                  <input type="number" class="stat-input" data-id="${s.id}" value="${s.target}">
                </div>
              `).join('')}
              <button class="btn-primary" onclick="saveAdminStats()">Update Counters</button>
            </div>

            <div id="tab-news" class="admin-tab-content">
              <h3>Manage News</h3>
              <div class="add-news-form" style="margin-bottom: 2rem; border-bottom: 1px solid var(--c-border); padding-bottom: 2rem;">
                <h4 id="news-form-title">Add New Article</h4>
                <input type="hidden" id="edit-news-id">
                <div class="form-group"><input type="text" id="new-news-title" placeholder="Article Title"></div>
                <div class="form-group"><textarea id="new-news-desc" placeholder="Article Description"></textarea></div>
                <div class="form-group">
                  <label>Image Upload</label>
                  <div id="edit-news-img-preview" style="display:none; margin-bottom: 10px;"><img src="" style="height: 50px; border-radius: 5px;"></div>
                  <input type="file" id="new-news-file" accept="image/*" onchange="handleAdminFileUpload(this)">
                  <input type="hidden" id="new-news-img-base64">
                </div>
                <div style="display: flex; gap: 10px;">
                  <button id="news-submit-btn" class="btn-primary" onclick="addAdminNews()">Publish Article</button>
                  <button id="news-cancel-btn" class="btn-primary danger" style="display:none;" onclick="cancelEditNews()">Cancel</button>
                </div>
              </div>
              <div class="admin-news-list">
                ${data.news.map(n => `
                  <div class="admin-news-item">
                    <span>${n.title}</span>
                    <div style="display: flex; gap: 5px;">
                      <button class="icon-btn" title="Edit" onclick="startEditNews(${n.id})"><i class="fa-solid fa-pen-to-square"></i></button>
                      <button class="icon-btn danger" title="Delete" onclick="window.SiteData.deleteNews(${n.id})"><i class="fa-solid fa-trash"></i></button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Registrations Tab -->
            <!-- Settings Tab -->
          <div id="tab-settings" class="admin-tab-content">
            <h2 data-i18n="admin.settings">Settings</h2>
            <div class="grid-2">
              <div class="card-3d" style="padding: 1.5rem;">
                <h3>Contact Info</h3>
                <label>Email</label>
                <input type="email" id="set-email" value="${data.settings?.contact?.email || ''}" class="stat-input" style="width:100%; margin-bottom:1rem;">
                <label>Phone</label>
                <input type="text" id="set-phone" value="${data.settings?.contact?.phone || ''}" class="stat-input" style="width:100%; margin-bottom:1rem;">
                <label>Fax</label>
                <input type="text" id="set-fax" value="${data.settings?.contact?.fax || ''}" class="stat-input" style="width:100%; margin-bottom:1rem;">
                <label>Location (AR)</label>
                <input type="text" id="set-loc-ar" value="${data.settings?.contact?.location_ar || ''}" class="stat-input" style="width:100%; margin-bottom:1rem;">
                <label>Location (EN)</label>
                <input type="text" id="set-loc-en" value="${data.settings?.contact?.location_en || ''}" class="stat-input" style="width:100%; margin-bottom:1rem;">
              </div>
              <div class="card-3d" style="padding: 1.5rem;">
                <h3>Social Links</h3>
                <label>Facebook</label>
                <input type="text" id="set-fb" value="${data.settings?.social?.facebook || ''}" class="stat-input" style="width:100%; margin-bottom:1rem;" placeholder="https://facebook.com/...">
                <label>Instagram</label>
                <input type="text" id="set-ig" value="${data.settings?.social?.instagram || ''}" class="stat-input" style="width:100%; margin-bottom:1rem;" placeholder="https://instagram.com/...">
                <label>Twitter (X)</label>
                <input type="text" id="set-tw" value="${data.settings?.social?.twitter || ''}" class="stat-input" style="width:100%; margin-bottom:1rem;" placeholder="https://twitter.com/...">
                <label>YouTube</label>
                <input type="text" id="set-yt" value="${data.settings?.social?.youtube || ''}" class="stat-input" style="width:100%; margin-bottom:1rem;" placeholder="https://youtube.com/...">
                <label>LinkedIn</label>
                <input type="text" id="set-li" value="${data.settings?.social?.linkedin || ''}" class="stat-input" style="width:100%; margin-bottom:1rem;" placeholder="https://linkedin.com/...">
                <label>TikTok</label>
                <input type="text" id="set-tt" value="${data.settings?.social?.tiktok || ''}" class="stat-input" style="width:100%; margin-bottom:1rem;" placeholder="https://tiktok.com/...">
              </div>
            </div>
            <div class="card-3d" style="padding: 1.5rem; margin-top: 1rem;">
              <h3>Legal Content</h3>
              <div class="grid-2">
                <div>
                  <label>Privacy Policy (AR)</label>
                  <textarea id="set-priv-ar" class="stat-input" style="width:100%; height: 100px; margin-bottom:1rem;">${data.settings?.legal?.privacy_ar || ''}</textarea>
                  <label>Privacy Policy (EN)</label>
                  <textarea id="set-priv-en" class="stat-input" style="width:100%; height: 100px;">${data.settings?.legal?.privacy_en || ''}</textarea>
                </div>
                <div>
                  <label>Terms of Use (AR)</label>
                  <textarea id="set-terms-ar" class="stat-input" style="width:100%; height: 100px; margin-bottom:1rem;">${data.settings?.legal?.terms_ar || ''}</textarea>
                  <label>Terms of Use (EN)</label>
                  <textarea id="set-terms-en" class="stat-input" style="width:100%; height: 100px;">${data.settings?.legal?.terms_en || ''}</textarea>
                </div>
              </div>
            </div>
            <button class="btn-primary" onclick="saveAdminSettings()" style="margin-top:1rem;">Save All Settings</button>
          </div>

          <div id="tab-regs" class="admin-tab-content">
              <h3>Student Registrations</h3>
              <div class="admin-table-wrapper">
                <table class="admin-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Name</th>
                      <th>Phone</th>
                      <th>Sport</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${data.registrations.map(r => `
                      <tr>
                        <td>${r.submittedAt}</td>
                        <td>${r.name}</td>
                        <td>${r.phone || '-'}</td>
                        <td>${r.sport === 'Other' ? r.sportOther : r.sport}</td>
                        <td>
                          <button class="icon-btn danger" onclick="window.SiteData.deleteRegistration(${r.id})">
                            <i class="fa-solid fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Calendar Tab -->
            <div id="tab-calendar" class="admin-tab-content">
              <h3>Manage Calendar</h3>
              <div class="add-news-form" style="margin-bottom: 2rem; border-bottom: 1px solid var(--c-border); padding-bottom: 2rem;">
                <h4>Add New Event</h4>
                <div class="form-group"><input type="text" id="event-title" placeholder="Event Title | عنوان الفعالية"></div>
                <div class="form-group"><input type="text" id="event-date" placeholder="Date (e.g. Oct 20) | التاريخ"></div>
                <div class="form-group">
                  <label>Event Image Upload</label>
                  <input type="file" id="event-file" accept="image/*" onchange="handleAdminFileUpload(this, 'event-img-base64')">
                  <input type="hidden" id="event-img-base64">
                </div>
                <button class="btn-primary" onclick="addAdminEvent()">Add to Calendar</button>
              </div>
              <div class="admin-news-list">
                ${data.events.map(e => `
                  <div class="admin-news-item">
                    <span>${e.title} (${e.date})</span>
                    <button class="icon-btn danger" onclick="window.SiteData.deleteEvent(${e.id})"><i class="fa-solid fa-trash"></i></button>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Results Tab -->
            <div id="tab-results" class="admin-tab-content">
              <h3>Manage Results</h3>
              <div class="add-news-form" style="margin-bottom: 2rem; border-bottom: 1px solid var(--c-border); padding-bottom: 2rem;">
                <h4>Add Professional Result</h4>
                <div class="form-group"><input type="text" id="res-title" placeholder="Competition Name | اسم المنافسة"></div>
                <div class="form-group"><input type="text" id="res-score" placeholder="Result/Score | النتيجة"></div>
                <div class="form-group"><input type="text" id="res-date" placeholder="Date | التاريخ"></div>
                <button class="btn-primary" onclick="addAdminResult()">Add Result</button>
              </div>
              <div class="admin-news-list">
                ${data.results.map(r => `
                  <div class="admin-news-item">
                    <span>${r.title}: ${r.score}</span>
                    <button class="icon-btn danger" onclick="window.SiteData.deleteResult(${r.id})"><i class="fa-solid fa-trash"></i></button>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Page Editors -->
            ${['fasu', 'education', 'programmes'].map(pId => `
              <div id="tab-${pId}" class="admin-tab-content">
                <h3>Edit ${pId.charAt(0).toUpperCase() + pId.slice(1)} Page</h3>
                <div class="admin-lang-split">
                  <div class="admin-lang-col">
                    <h4>Arabic (العربية)</h4>
                    <div class="form-group"><label>Title</label><input type="text" id="${pId}-ar-title" value="${data.pages[pId].ar.title}"></div>
                    <div class="form-group"><label>Content</label><textarea id="${pId}-ar-content" style="height:200px;">${data.pages[pId].ar.content}</textarea></div>
                  </div>
                  <div class="admin-lang-col">
                    <h4>English (الإنجليزية)</h4>
                    <div class="form-group"><label>Title</label><input type="text" id="${pId}-en-title" value="${data.pages[pId].en.title}"></div>
                    <div class="form-group"><label>Content</label><textarea id="${pId}-en-content" style="height:200px;">${data.pages[pId].en.content}</textarea></div>
                  </div>
                </div>
                <button class="btn-primary" onclick="saveAdminPage('${pId}')">Save ${pId} Settings</button>
              </div>
            `).join('')}


          </div>
        </div>
      </section>
    `;
  },

  calendar: () => {
    const data = window.SiteData.data;
    const eventsHtml = data.events.length > 0 ? data.events.map(e => `
      <div class="card-3d event-card">
        ${e.image ? `<div class="event-img" style="background: url('${e.image}') center/cover"></div>` : ''}
        <div class="event-info">
          <div class="news-date">${e.date}</div>
          <h3>${e.title}</h3>
        </div>
      </div>
    `).join('') : `
      <div class="card-3d" style="text-align:center; padding: 4rem; grid-column: 1/-1;">
        <i class="fa-regular fa-calendar-alt" style="font-size: 4rem; color: var(--c-primary); margin-bottom: 1rem;"></i>
        <h3 data-i18n="nav.calendar">Upcoming Events</h3>
        <p>Stay tuned for university sports events.</p>
      </div>
    `;

    return `
      <section id="calendar-page" style="padding-top: 8rem;">
        <h2 class="sec-title" data-i18n="nav.calendar">Calendar</h2>
        <div class="grid-3">${eventsHtml}</div>
      </section>
    `;
  },

  results: () => {
    const data = window.SiteData.data;
    const itemsHtml = data.results.length > 0 ? data.results.map(r => `
      <div class="card-3d" style="display: flex; justify-content: space-between; align-items: center; padding: 1.5rem 2rem;">
        <div>
          <span class="news-date">${r.date}</span>
          <h3 style="margin: 5px 0 0 0;">${r.title}</h3>
        </div>
        <div class="res-score-badge">${r.score}</div>
      </div>
    `).join('') : `
      <div class="card-3d" style="text-align:center; padding: 4rem; grid-column: 1/-1;">
        <i class="fa-solid fa-trophy" style="font-size: 4rem; color: var(--c-primary); margin-bottom: 1rem;"></i>
        <h3>No results available to display.</h3>
      </div>
    `;

    return `
      <section id="results-page" style="padding-top: 8rem;">
        <h2 class="sec-title" data-i18n="nav.results">Results</h2>
        <div style="display: grid; gap: 1rem; max-width: 800px; margin: 0 auto;">${itemsHtml}</div>
      </section>
    `;
  },

  fasu: () => Views.renderPage('fasu'),
  education: () => Views.renderPage('education'),
  programmes: () => Views.renderPage('programmes'),

  renderPage: (id) => {
    const data = window.SiteData.data;
    const lang = window.I18nManager.currentLang;
    const p = data.pages[id][lang];
    return `
      <section style="padding-top: 8rem; max-width: 900px;">
        <h2 class="sec-title">${p.title}</h2>
        <div class="card-3d" style="padding: 3rem; line-height: 1.8; font-size: 1.1rem; white-space: pre-wrap;">
          ${p.content}
        </div>
      </section>
    `;
  },

  privacy: () => {
    const data = window.SiteData.data;
    const lang = window.I18nManager.currentLang;
    const content = lang === 'ar' ? (data.settings?.legal?.privacy_ar || '') : (data.settings?.legal?.privacy_en || '');
    return `
      <section id="privacy-page" style="padding-top: 8rem; max-width: 800px;">
        <h2 class="sec-title" data-i18n="footer.privacy">Privacy Policy</h2>
        <div class="card-3d" style="padding: 2rem; line-height: 1.8; white-space: pre-wrap;">
          ${content}
        </div>
      </section>
    `;
  },

  terms: () => {
    const data = window.SiteData.data;
    const lang = window.I18nManager.currentLang;
    const content = lang === 'ar' ? (data.settings?.legal?.terms_ar || '') : (data.settings?.legal?.terms_en || '');
    return `
      <section id="terms-page" style="padding-top: 8rem; max-width: 800px;">
        <h2 class="sec-title" data-i18n="footer.terms">Terms of Use</h2>
        <div class="card-3d" style="padding: 2rem; line-height: 1.8; white-space: pre-wrap;">
          ${content}
        </div>
      </section>
    `;
  },

  sports: () => {
    const lang = window.I18nManager.currentLang;
    
    // Helper to get sortable name (skips "ال" in Arabic)
    const getSortableName = (s) => {
      let name = lang === 'ar' ? s.ar : s.en;
      if (lang === 'ar' && name.startsWith('ال')) {
        return name.substring(2);
      }
      return name;
    };

    // Create sorted map based on language
    const grouped = {};
    SPORTS_DATABASE.forEach(s => {
      const sortName = getSortableName(s);
      let letter = sortName.charAt(0).toUpperCase();
      
      // Special case for numbers
      if (!isNaN(letter)) letter = '#';
      
      if (!grouped[letter]) grouped[letter] = [];
      grouped[letter].push(s);
    });

    // Sort letters alphabetically
    const letters = Object.keys(grouped).sort((a, b) => {
      if (a === '#') return -1;
      if (b === '#') return 1;
      return a.localeCompare(b, lang === 'ar' ? 'ar' : 'en');
    });

    // Sort sports within each group
    letters.forEach(l => {
      grouped[l].sort((a, b) => getSortableName(a).localeCompare(getSortableName(b), lang === 'ar' ? 'ar' : 'en'));
    });
    
    const alphaNav = letters.map(l => `
      <a href="#sports" onclick="scrollToElement('sports-sec-${l}')" class="alpha-link">${l}</a>
    `).join('');

    const directory = letters.map(l => `
      <div id="sports-sec-${l}" class="sports-group">
        <h3 class="alpha-header">${l}</h3>
        <div class="sports-list">
          ${grouped[l].map(s => `
            <div class="sport-item card-3d">
              <span>${lang === 'ar' ? s.ar : s.en}</span>
              <i class="fa-solid fa-chevron-right" style="font-size: 0.7rem; opacity: 0.3;"></i>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');

    return `
      <section id="sports-page" style="padding-top: 8rem;">
        <h2 class="sec-title" data-i18n="nav.sports">Sports</h2>
        <div class="alpha-nav card-3d" style="direction: ltr;">${alphaNav}</div>
        <div class="sports-directory">${directory}</div>
      </section>
    `;
  },

  placeholder: (title) => `
    <section style="padding-top: 8rem; min-height: 60vh; text-align: center;">
      <h2 class="sec-title" data-i18n="nav.${title.toLowerCase()}">${title}</h2>
      <div class="card-3d" style="display:inline-block;">
        <p>This section is under construction for the FASU Portal.</p>
      </div>
    </section>
  `
};

class Router {
  constructor() {
    this.appContainer = document.getElementById('app');
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('dataUpdate', () => this.handleRoute());
    this.handleRoute();
  }

  handleRoute() {
    const hash = window.location.hash.replace('#', '') || 'home';
    
    if (hash === 'admin' && !sessionStorage.getItem('fasu_admin')) {
      window.location.hash = '#home';
      return;
    }

    const view = Views[hash] ? Views[hash] : () => Views.placeholder(hash);
    
    gsap.to(this.appContainer, {
      opacity: 0,
      y: 20,
      duration: 0.3,
      onComplete: () => {
        this.appContainer.innerHTML = view();
        window.I18nManager.translateDOM(this.appContainer);

        document.querySelectorAll('.nav-link').forEach(link => {
          link.classList.remove('active');
          if(link.getAttribute('href') === `#${hash}` || (hash === 'home' && link.getAttribute('href') === '#home')) {
            link.classList.add('active');
          }
        });

        this.initViewAnimations(hash);

        gsap.to(this.appContainer, {
          opacity: 1,
          y: 0,
          duration: 0.4
        });
      }
    });

    window.scrollTo(0, 0);
  }

  initViewAnimations(hash) {
    if (hash === 'home') {
      const statNums = document.querySelectorAll('.stat-num');
      statNums.forEach(stat => {
        const target = +stat.getAttribute('data-target');
        gsap.to(stat, {
          innerHTML: target,
          duration: 2,
          snap: { innerHTML: 1 }
        });
      });
    }
  }
}

window.scrollToElement = (id) => {
  const el = document.getElementById(id);
  if(el) {
    const offset = 120; // Header offset
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
};

// Global Helpers
window.switchAdminTab = (tabId) => {
  document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
  document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tabId).classList.add('active');
  event.target.classList.add('active');
};

window.saveAdminGeneral = () => {
  window.SiteData.updateHero('ar', {
    title1: document.getElementById('hero-ar-t1').value,
    title2: document.getElementById('hero-ar-t2').value,
    subtitle: document.getElementById('hero-ar-sub').value
  });
  window.SiteData.updateHero('en', {
    title1: document.getElementById('hero-en-t1').value,
    title2: document.getElementById('hero-en-t2').value,
    subtitle: document.getElementById('hero-en-sub').value
  });
  alert("Bilingual hero settings saved!");
};

window.saveAdminStats = () => {
  const inputs = document.querySelectorAll('.stat-input');
  inputs.forEach(input => {
    window.SiteData.updateStat(input.dataset.id, input.value);
  });
  alert("Statistics updated!");
};

window.handleAdminFileUpload = (input, targetId = 'new-news-img-base64') => {
  const file = input.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      document.getElementById(targetId).value = e.target.result;
    };
    reader.readAsDataURL(file);
  }
};

window.addAdminNews = () => {
  const editId = document.getElementById('edit-news-id').value;
  const title = document.getElementById('new-news-title').value;
  const desc = document.getElementById('new-news-desc').value;
  const image = document.getElementById('new-news-img-base64').value;
  
  if(!title) return alert("Please provide at least a title.");
  
  if (editId) {
    const updateData = { title, desc };
    if (image) updateData.image = image;
    window.SiteData.updateNews(parseInt(editId), updateData);
    alert("News article updated!");
    cancelEditNews();
  } else {
    if(!image) return alert("Please provide an image for new articles.");
    window.SiteData.addNews({ title, desc, image, date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) });
    alert("News article published!");
    // Clear form
    document.getElementById('new-news-title').value = '';
    document.getElementById('new-news-desc').value = '';
    document.getElementById('new-news-img-base64').value = '';
    document.getElementById('new-news-file').value = '';
  }
};

window.startEditNews = (id) => {
  const newsItem = window.SiteData.data.news.find(n => n.id === id);
  if (!newsItem) return;

  document.getElementById('edit-news-id').value = id;
  document.getElementById('new-news-title').value = newsItem.title;
  document.getElementById('new-news-desc').value = newsItem.desc;
  document.getElementById('new-news-img-base64').value = ''; // Don't overwrite unless new upload
  
  document.getElementById('news-form-title').innerText = "Edit Article";
  document.getElementById('news-submit-btn').innerText = "Save Changes";
  document.getElementById('news-cancel-btn').style.display = 'block';

  const preview = document.getElementById('edit-news-img-preview');
  preview.style.display = 'block';
  preview.querySelector('img').src = newsItem.image;

  gsap.to('.add-news-form', { backgroundColor: 'rgba(62, 217, 122, 0.05)', duration: 0.3 });
  window.scrollTo({ top: document.querySelector('.add-news-form').offsetTop - 100, behavior: 'smooth' });
};

window.cancelEditNews = () => {
  document.getElementById('edit-news-id').value = '';
  document.getElementById('new-news-title').value = '';
  document.getElementById('new-news-desc').value = '';
  document.getElementById('new-news-img-base64').value = '';
  document.getElementById('new-news-file').value = '';
  
  document.getElementById('news-form-title').innerText = "Add New Article";
  document.getElementById('news-submit-btn').innerText = "Publish Article";
  document.getElementById('news-cancel-btn').style.display = 'none';
  document.getElementById('edit-news-img-preview').style.display = 'none';

  gsap.to('.add-news-form', { backgroundColor: 'transparent', duration: 0.3 });
};

window.addAdminEvent = () => {
  const title = document.getElementById('event-title').value;
  const date = document.getElementById('event-date').value;
  const image = document.getElementById('event-img-base64').value;
  if(!title || !date) return alert("Please provide title and date.");
  window.SiteData.addEvent({ title, date, image });
  alert("Event added to calendar!");
  // Clear
  document.getElementById('event-title').value = '';
  document.getElementById('event-date').value = '';
};

window.addAdminResult = () => {
  const title = document.getElementById('res-title').value;
  const score = document.getElementById('res-score').value;
  const date = document.getElementById('res-date').value;
  if(!title || !score) return alert("Please provide title and score.");
  window.SiteData.addResult({ title, score, date });
  alert("Result added!");
  document.getElementById('res-title').value = '';
  document.getElementById('res-score').value = '';
};

window.saveAdminPage = (pageId) => {
  window.SiteData.updatePage(pageId, 'ar', {
    title: document.getElementById(`${pageId}-ar-title`).value,
    content: document.getElementById(`${pageId}-ar-content`).value
  });
  window.SiteData.updatePage(pageId, 'en', {
    title: document.getElementById(`${pageId}-en-title`).value,
    content: document.getElementById(`${pageId}-en-content`).value
  });
  alert(`${pageId} page content saved!`);
};

window.toggleOtherSport = (val) => {
  const otherGroup = document.getElementById('other-sport-group');
  const otherInput = document.getElementById('reg-sport-other');
  if (val === 'Other') {
    otherGroup.style.display = 'block';
    otherInput.required = true;
    gsap.from(otherGroup, { height: 0, opacity: 0, duration: 0.3 });
  } else {
    otherGroup.style.display = 'none';
    otherInput.required = false;
  }
};

window.saveAdminSettings = () => {
  const sections = {
    contact: {
      email: document.getElementById('set-email').value,
      phone: document.getElementById('set-phone').value,
      fax: document.getElementById('set-fax').value,
      location_ar: document.getElementById('set-loc-ar').value,
      location_en: document.getElementById('set-loc-en').value
    },
    social: {
      facebook: document.getElementById('set-fb').value,
      instagram: document.getElementById('set-ig').value,
      twitter: document.getElementById('set-tw').value,
      youtube: document.getElementById('set-yt') ? document.getElementById('set-yt').value : '',
      linkedin: document.getElementById('set-li') ? document.getElementById('set-li').value : '',
      tiktok: document.getElementById('set-tt') ? document.getElementById('set-tt').value : ''
    },
    legal: {
      privacy_ar: document.getElementById('set-priv-ar').value,
      privacy_en: document.getElementById('set-priv-en').value,
      terms_ar: document.getElementById('set-terms-ar').value,
      terms_en: document.getElementById('set-terms-en').value
    }
  };

  for (const section in sections) {
    for (const key in sections[section]) {
      window.SiteData.updateSettings(section, key, sections[section][key]);
    }
  }
  
  alert("Site settings saved successfully!");
  if (window.syncFooter) window.syncFooter();
};

window.handleRegistrationSubmit = (e) => {
  e.preventDefault();
  const regData = {
    name: document.getElementById('reg-name').value,
    latinName: document.getElementById('reg-latin-name').value,
    email: document.getElementById('reg-email').value,
    phone: document.getElementById('reg-phone').value,
    nin: document.getElementById('reg-nin').value,
    dob: document.getElementById('reg-dob').value,
    pob: document.getElementById('reg-pob').value,
    id: document.getElementById('reg-id').value,
    univ: document.getElementById('reg-univ').value,
    sport: document.getElementById('reg-sport').value,
    sportOther: document.getElementById('reg-sport-other') ? document.getElementById('reg-sport-other').value : ''
  };
  
  if (window.SiteData.addRegistration(regData)) {
    document.getElementById('athleteRegForm').style.display = 'none';
    document.getElementById('reg-success-msg').style.display = 'block';
    gsap.from('#reg-success-msg', { scale: 0.8, opacity: 0, duration: 0.5 });
  }
};

window.AppRouter = new Router();
