/* PT. Digital Power Talent — prototype publik non-admin (static, GitHub Pages).
   Data awal dari inventaris web lama 31 Desember 2026. */
"use strict";

/* ================= data ================= */
const WA = "https://wa.me/6285385077350";
const CAREER_URL = "https://app.digitalpowertalent.com/job-vacancies";

const SERVICES = [
  {slug:"customer-service-basic",cat:"Customer Support",name:"Customer Service Basic",price:2000000,unit:"/bulan",desc:"Layanan pelanggan dasar untuk menjaga respons tetap rapi dan tercatat.",features:["Response time 24 jam","Dukungan email","Laporan bulanan"]},
  {slug:"customer-service-pro",cat:"Customer Support",name:"Customer Service Pro",price:3000000,unit:"/bulan",desc:"Layanan pelanggan multi-channel dengan respons lebih cepat dan laporan berkala.",features:["Response time cepat","Multi-channel","Laporan mingguan"]},
  {slug:"customer-service-premium",cat:"Customer Support",name:"Customer Service Premium",price:4000000,unit:"/bulan",desc:"Dukungan pelanggan menyeluruh dengan agen khusus dan prioritas SLA.",features:["Dukungan 24/7","Dedicated agent","SLA prioritas","Analisis kepuasan"]},
  {slug:"setup-digital-fundraising-platform",cat:"Digital Fundraising",name:"Setup Digital Fundraising Platform",price:5000000,unit:"/proyek skala kecil",desc:"Fondasi platform fundraising digital: halaman donasi, pembayaran, dan dashboard pengelolaan.",features:["Landing page khusus","Integrasi payment gateway","Dashboard admin","Training admin"]},
  {slug:"social-media-management",cat:"Digital Marketing",name:"Social Media Management",price:3500000,unit:"/bulan",desc:"Pengelolaan media sosial bulanan dengan konten, copywriting, dan laporan yang jelas.",features:["15 feed & story/bulan","Copywriting & design","Laporan bulanan","Setup ads management"]},
  {slug:"marketer-pro",cat:"Digital Marketing",name:"Marketer Pro",price:2500000,unit:"/bulan",desc:"Paket marketer dengan target potensi yang lebih besar dan laporan real-time. Angka potensi bukan jaminan hasil.",features:["Potensi donasi Rp20–40 juta","Jangkauan 2,3–4 ribu","Interaksi 1–2 ribu","Potensi closing 50–300","Laporan real-time","Data donatur"]},
  {slug:"marketer-basic",cat:"Digital Marketing",name:"Marketer Basic",price:2000000,unit:"/bulan",desc:"Paket marketer awal untuk mulai menggerakkan kampanye secara terukur. Angka potensi bukan jaminan hasil.",features:["Potensi dana Rp4–8 juta","Jangkauan 3,3–7 ribu","Interaksi 1,5–2,6 ribu","Potensi closing 30–80","Laporan real-time","Data donatur"]},
  {slug:"marketer-premium",cat:"Digital Marketing",name:"Marketer Premium",price:3000000,unit:"/bulan",desc:"Strategi kampanye khusus dengan manajer khusus dan laporan ekstensif.",features:["Laporan ekstensif","Jangkauan ekstra luas","Dedicated manager","Strategi kampanye khusus"]},
  {slug:"finance-management",cat:"Finance",name:"Finance Management",price:7000000,unit:"/bulan",desc:"Pengelolaan keuangan organisasi yang tertib: pembukuan, laporan, dan analisis arus kas.",features:["Pembukuan","Laporan bulanan","Analisis arus kas","Konsultasi pajak"]},
  {slug:"konsultasi-it-keamanan-data",cat:"System & IT",name:"Konsultasi IT & Keamanan Data",price:4000000,unit:"/proyek",desc:"Audit dan penguatan keamanan IT agar data organisasi lebih terlindungi.",features:["Laporan audit IT","Security hardening","Strategi backup","2 sesi konsultasi"]},
  {slug:"marketing-system",cat:"System & IT",name:"Marketing System",price:20000000,unit:"/proyek",desc:"Sistem marketing terpadu: otomasi, CRM, dan laporan real-time dalam satu alur.",features:["Marketing automation","Integrasi CRM","Laporan real-time","Training sistem"]},
  {slug:"ai-growth-system",cat:"System & IT",name:"AI Growth System",price:3500000,unit:"/proyek",desc:"Otomatisasi dan analitik berbasis AI untuk membantu pertumbuhan yang terukur.",features:["Analitik prediktif","Otomatisasi AI","Skalabilitas","Integrasi API"]},
  {slug:"operational-support",cat:"Operations",name:"Operational Support",price:15000000,unit:"/bulan",desc:"Dukungan operasional dan administratif agar proses organisasi berjalan efisien.",features:["Manajemen administratif","Optimasi proses","Laporan operasional","Audit efisiensi"]}
];
const CATEGORIES = ["All","Customer Support","Digital Fundraising","Digital Marketing","Finance","System & IT","Operations"];

const PARTNERS_ROW1 = ["Yayasan Solidaritas Muda Indonesia","Yayasan Wahana Muda Indonesia","Pesantren Nurul Tarbiatil Falah Bogor","Yayasan Mukhtarul Adalah Bogor","Way Kopi","Yayasan Sayap Ibu","YKAPI","Yayasan Pita Kuning","Visi Maha Karya","YCAB Foundation","Yayasan Pulih","Jurnal Perempuan","Panti Asuhan Muslimin","YPAC Jakarta","YOAI Foundation","Yayasan Emmanuel","Yayasan Kanker Indonesia","Yayasan Jantung Indonesia","Suitmedia","Whello","Arfadia","Logique Digital","Tonjoo Studio","Antikode","Definite"];
const PARTNERS_ROW2 = ["Bounche","Glovory","Onero Solutions","Doxadigital","Sagara Technology","Crocodic","GITS Indonesia","Eannovate","Dihardja Software","Nusanet","Radya Labs","4VisionMedia","Agate Studio","Kummara","Biteship","KiriminAja","Krealogi","Olsera","eCampuz","Sevima","Jagoan Hosting","Qwords","DomaiNesia","IDwebhost","WIR Group"];

const FAQS = [
  {q:"Bagaimana cara memulai layanan digital fundraising?",a:"Mulai dari konsultasi awal gratis melalui WhatsApp atau form kontak. Kami menilai kebutuhan dan potensi organisasi Anda, lalu menyusun strategi yang terukur sebelum kampanye dijalankan."},
  {q:"Apakah tersedia paket untuk startup atau organisasi yang baru mulai?",a:"Tersedia. Paket bersifat fleksibel mengikuti kebutuhan dan anggaran, sehingga organisasi yang baru memulai tetap bisa bergerak dengan fondasi yang benar."},
  {q:"Bagaimana konsultasi IT dan keamanan data dilakukan?",a:"Kami melakukan assessment untuk mengidentifikasi kerentanan, memberi rekomendasi perbaikan, dan membantu implementasi standar industri. Kerahasiaan data dijaga, termasuk melalui NDA bila diperlukan."},
  {q:"Berapa lama durasi pengerjaan proyek?",a:"Landing page sederhana umumnya 1–2 minggu. Kampanye marketing berjalan bulanan. Proyek IT khusus umumnya 1–3 bulan, tergantung ruang lingkup yang disepakati."},
  {q:"Wilayah mana saja yang dilayani?",a:"Kami melayani organisasi di seluruh Indonesia dan internasional secara remote."},
  {q:"Bagaimana model pembayarannya?",a:"Tersedia model paket bulanan, berbasis proyek, atau milestone untuk proyek besar. Rinciannya disepakati di awal agar transparan."},
  {q:"Bagaimana laporan dan pengukuran hasilnya?",a:"Laporan diberikan berkala dan terukur: KPI mingguan/bulanan, dashboard fundraising real-time, serta transparansi progres untuk proyek IT."}
];

const ARTICLES = [
  {slug:"memulai-fundraising-digital",cat:"Digital Fundraising",date:"Artikel panduan",title:"Memulai Fundraising Digital: Fondasi yang Perlu Disiapkan",excerpt:"Sebelum kampanye berjalan, ada fondasi sederhana yang membuat donasi lebih mudah masuk dan lebih mudah dipertanggungjawabkan.",body:["Fundraising digital yang sehat dimulai dari kejelasan: program apa yang didanai, siapa penerimanya, dan bagaimana donatur melihat dampaknya. Tanpa tiga hal itu, iklan hanya mempercepat kebingungan.","Fondasi berikutnya adalah jalur donasi yang pendek. Halaman donasi yang jelas, pilihan nominal yang masuk akal, dan metode pembayaran yang familiar seperti QRIS, transfer bank, dan e-wallet membuat calon donatur tidak berhenti di tengah jalan.","Terakhir, siapkan pencatatan sejak hari pertama. Data donatur, laporan berkala, dan dashboard yang bisa dilihat tim membuat kepercayaan tumbuh — dan kepercayaan adalah mata uang utama fundraising.","Bila organisasi Anda sedang menyiapkan langkah pertama, tim kami dapat membantu menilai kebutuhan dan menyusun strategi yang terukur melalui konsultasi awal."]},
  {slug:"marketing-berbasis-data",cat:"Digital Marketing",date:"Artikel panduan",title:"Marketing Berbasis Data untuk Organisasi Sosial",excerpt:"Konten yang baik penting, tetapi keputusan yang diambil dari data membuat anggaran kampanye bekerja lebih jujur.",body:["Banyak organisasi membuat konten setiap hari, tetapi tidak tahu konten mana yang benar-benar menggerakkan orang untuk bertindak. Di sinilah data berperan: jangkauan, interaksi, dan konversi dibaca bersama, bukan sendiri-sendiri.","Marketing berbasis data berarti setiap kampanye punya tujuan yang jelas sebelum dimulai, lalu dievaluasi dengan KPI yang sama setiap periode. Yang bekerja diperbesar, yang tidak bekerja diperbaiki atau dihentikan.","Laporan yang rapi juga membantu pimpinan mengambil keputusan tanpa menebak. Anggaran berikutnya dialokasikan ke saluran yang terbukti, bukan yang paling ramai dibicarakan.","Pendekatan ini kami pakai pada layanan digital marketing dan paket marketer, lengkap dengan laporan berkala agar progres selalu terlihat."]},
  {slug:"keamanan-data-organisasi",cat:"System & IT",date:"Artikel panduan",title:"Keamanan Data Organisasi: Mulai dari yang Paling Dasar",excerpt:"Sebagian besar insiden data berawal dari hal dasar yang terlewat. Berikut urutan perbaikan yang masuk akal untuk organisasi kecil dan menengah.",body:["Keamanan data tidak selalu berarti membeli perangkat mahal. Langkah pertama adalah mengetahui aset apa saja yang dimiliki: akun, domain, email, database donatur, dan siapa saja yang punya akses.","Setelah itu, rapikan akses. Gunakan kata sandi kuat dan autentikasi dua faktor, batasi hak akses sesuai peran, dan cabut akses orang yang sudah tidak bertugas.","Backup adalah lapisan berikutnya. Data penting perlu salinan yang terpisah dan pernah diuji pemulihannya, bukan sekadar tersimpan.","Melalui konsultasi IT dan keamanan data, kami membantu assessment, security hardening, dan strategi backup yang sesuai skala organisasi Anda."]}
];

const I18N = {
  id:{navHome:"Beranda",navAbout:"Tentang Kami",navServices:"Layanan",navProducts:"Produk Jasa",navBlog:"Blog",navCareer:"Karier",navContact:"Kontak",navCta:"Hubungi Kami",
    footerTag:"Mitra transformasi digital untuk fundraising, marketing, dan solusi IT yang amanah, terukur, dan berdampak.",footerServices:"Layanan",footerCompany:"Perusahaan",footerContact:"Kontak",footerHours:"Senin–Jumat, 09.00–17.00 WIB",legalTerms:"Syarat & Ketentuan",legalPrivacy:"Kebijakan Privasi",
    chatSub:"Jawaban cepat seputar layanan kami",chatSend:"Kirim",},
  en:{navHome:"Home",navAbout:"About Us",navServices:"Services",navProducts:"Service Products",navBlog:"Blog",navCareer:"Careers",navContact:"Contact",navCta:"Contact Us",
    footerTag:"Your digital transformation partner for fundraising, marketing, and IT solutions that are trustworthy, measurable, and impactful.",footerServices:"Services",footerCompany:"Company",footerContact:"Contact",footerHours:"Monday–Friday, 09.00–17.00 WIB",legalTerms:"Terms & Conditions",legalPrivacy:"Privacy Policy",
    chatSub:"Quick answers about our services",chatSend:"Send"}
};

/* ================= util ================= */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const rupiah = n => "Rp" + n.toLocaleString("id-ID");
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let lang = localStorage.getItem("dpt-lang") || "id";
const t = k => (I18N[lang] && I18N[lang][k]) || I18N.id[k] || k;

function toast(msg){
  const el = $("#toast");
  el.textContent = msg; el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(()=>{ el.hidden = true; }, 2600);
}

/* ================= cart ================= */
let cart = {};
try { cart = JSON.parse(localStorage.getItem("dpt-cart") || "{}"); } catch(e){ cart = {}; }
function saveCart(){ localStorage.setItem("dpt-cart", JSON.stringify(cart)); renderCartCount(); }
function cartCount(){ return Object.values(cart).reduce((a,b)=>a+b,0); }
function renderCartCount(){
  const c = $("#cartCount"), n = cartCount();
  c.textContent = n; c.hidden = n === 0;
}
function addToCart(slug){
  cart[slug] = (cart[slug] || 0) + 1;
  saveCart();
  const s = SERVICES.find(x=>x.slug===slug);
  toast((s ? s.name : "Layanan") + " ditambahkan ke daftar minat.");
}

/* ================= komponen ================= */
const ICONS = {
  fundraising:'<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9C1 8.5 3 5 6.5 5c2 0 3.7 1.1 5.5 3 1.8-1.9 3.5-3 5.5-3C21 5 23 8.5 21.5 12 19.5 16.4 12 21 12 21z"/></svg>',
  marketing:'<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>',
  it:'<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>'
};
function serviceCard(s){
  return `<article class="card reveal">
    <span class="tag">${esc(s.cat)}</span>
    <h3>${esc(s.name)}</h3>
    <p>${esc(s.desc)}</p>
    <ul>${s.features.slice(0,4).map(f=>`<li>${esc(f)}</li>`).join("")}</ul>
    <p class="price">${rupiah(s.price)}<small>${esc(s.unit)}</small></p>
    <div class="card-actions">
      <a class="btn btn-ghost btn-sm" href="#/produk-jasa/${s.slug}">Detail</a>
      <button class="btn btn-primary btn-sm" type="button" data-add="${s.slug}">+ Daftar Minat</button>
    </div>
  </article>`;
}
function ctaBand(){
  return `<section class="cta-band reveal">
    <h2>Siap bertumbuh dengan cara yang lebih tertata?</h2>
    <p>Ceritakan kebutuhan organisasi Anda. Konsultasi awal membantu memetakan langkah pertama yang paling masuk akal — tanpa kewajiban.</p>
    <a class="btn" href="${WA}" target="_blank" rel="noopener">Konsultasi via WhatsApp</a>
  </section>`;
}
function statsBlock(){
  const stats = [[50,"+","Klien & Mitra"],[120,"+","Proyek Selesai"],[15,"","Tim Profesional"],[5,"","Tahun Pengalaman"]];
  return `<div class="stats">${stats.map(([n,suf,label])=>`
    <div class="stat reveal"><div class="stat-num"><span data-count="${n}">0</span>${suf}</div><div class="stat-label">${label}</div></div>`).join("")}
  </div>`;
}
function marqueeBlock(){
  const row = (names, rev) => `<div class="marquee${rev?" reverse":""}" aria-hidden="false">${
    [...names, ...names].map((n,i)=>`<span class="partner-chip"${i>=names.length?' aria-hidden="true"':""}>${esc(n)}</span>`).join("")
  }</div>`;
  return `<div class="marquee-wrap">${row(PARTNERS_ROW1,false)}${row(PARTNERS_ROW2,true)}</div>`;
}

/* ================= views ================= */
function viewHome(){
  return `
  <section class="hero hero-night room-stage">
   <div class="hero-sticky">
    <div class="room-render" aria-hidden="true">
      <img class="room-frame is-front" src="assets/ruang3d/orbit-00.webp" alt="" decoding="sync" fetchpriority="high">
      <img class="room-frame" alt="" decoding="async" aria-hidden="true">
      <div class="room-vignette"></div>
    </div>
    <div class="hero-glyph" aria-hidden="true">
      <div class="hero-particle-wrap"><canvas class="hero-particle-logo" aria-hidden="true"></canvas><img class="particle-fallback" src="logo-dpt.webp" alt="" width="440" height="344" fetchpriority="high"></div>
    </div>
    <div class="room-welcome">
      <h1>Selamat datang di<br>Digital Power Talent</h1>
      <p class="room-welcome-sub">Digital fundraising, marketing, dan IT solutions.</p>
    </div>
    <div class="room-copy" aria-hidden="true"><p>Ruang bertumbuh</p><h2>YANG AMANAH,<br>TERUKUR,<br>DAN HIDUP.</h2></div>
    <p class="room-scroll-cue" aria-hidden="true"><span></span>Gulir untuk mengitari logo</p>
   </div>
  </section>

  <section class="section section-tight home-services">
    <p class="eyebrow reveal">Layanan Utama</p>
    <h2 class="reveal">Satu mitra untuk fundraising, marketing, dan IT</h2>
    <p class="lead reveal">Fokus kami jelas: membantu organisasi sosial dan bisnis bertumbuh secara profesional, tepercaya, dan berintegritas.</p>
    <div class="doors-grid">
      <a class="door-card door-1 reveal" href="#/produk-jasa" data-door-filter="Digital Fundraising">
        <span class="door-num">01</span><span class="door-icon">${ICONS.fundraising}</span>
        <h3>Digital Fundraising</h3>
        <p>Strategi fundraising berbasis data, landing page donasi, kampanye iklan, integrasi payment gateway, dan laporan real-time.</p>
        <span class="door-cta">Masuk pintu ini <i aria-hidden="true">→</i></span>
      </a>
      <a class="door-card door-2 reveal" href="#/produk-jasa" data-door-filter="Digital Marketing">
        <span class="door-num">02</span><span class="door-icon">${ICONS.marketing}</span>
        <h3>Digital Marketing</h3>
        <p>Social media management, branding, campaign Meta/Google/TikTok Ads, copywriting, desain, video pendek, dan analitik kampanye.</p>
        <span class="door-cta">Masuk pintu ini <i aria-hidden="true">→</i></span>
      </a>
      <a class="door-card door-3 reveal" href="#/produk-jasa" data-door-filter="System &amp; IT">
        <span class="door-num">03</span><span class="door-icon">${ICONS.it}</span>
        <h3>Konsultasi &amp; IT Solutions</h3>
        <p>Keamanan informasi, identitas digital, pengolahan data, IT support, serta pengembangan website dan aplikasi web.</p>
        <span class="door-cta">Masuk pintu ini <i aria-hidden="true">→</i></span>
      </a>
    </div>
  </section>

  <section class="section section-tight">
    <div class="split">
      <div>
        <p class="eyebrow reveal">Cerita Kami</p>
        <h2 class="reveal">Berawal dari kebutuhan tata kelola yang lebih berkeadilan</h2>
        <p class="lead reveal">PT. Digital Power Talent berawal dari kebutuhan sebuah yayasan pesantren akan tata kelola sumber daya manusia dan imbalan tim yang lebih tertata serta berkeadilan. Dari kebutuhan itu, kami berkembang menjadi perusahaan jasa profesional yang membantu yayasan dan organisasi menyeimbangkan misi sosial, sistem kerja, pendapatan, dan pengelolaan tim.</p>
        <p class="reveal"><a class="btn btn-ghost btn-sm" href="#/tentang">Baca Tentang Kami</a></p>
      </div>
      <div>${statsBlock()}</div>
    </div>
  </section>

  <section class="section section-tight">
    <p class="eyebrow reveal">Klien &amp; Mitra</p>
    <h2 class="reveal">Dipercaya oleh 50+ Organisasi Terkemuka</h2>
    <p class="lead reveal" style="margin-bottom:42px">Yayasan, pesantren, organisasi sosial, dan perusahaan teknologi yang pernah berjalan bersama kami.</p>
    ${marqueeBlock()}
  </section>

  <section class="section section-tight">
    <p class="eyebrow reveal">Blog</p>
    <h2 class="reveal">Catatan dan panduan terbaru</h2>
    <div class="grid-3" style="margin-top:42px">${ARTICLES.map(articleCard).join("")}</div>
  </section>
  ${ctaBand()}`;
}

function articleCard(a, i){
  return `<article class="card reveal">
    <div class="blog-cover${i%2?" alt":""}" aria-hidden="true"></div>
    <span class="tag">${esc(a.cat)}</span>
    <h3>${esc(a.title)}</h3>
    <p>${esc(a.excerpt)}</p>
    <p class="blog-meta">${esc(a.date)}</p>
    <div class="card-foot"><a class="btn btn-ghost btn-sm" href="#/blog/${a.slug}">Baca Artikel</a></div>
  </article>`;
}

function viewTentang(){
  const missions = ["Membangun ekosistem fundraising digital yang manusiawi dan berkelanjutan.","Menghadirkan marketing kreatif berbasis data.","Mengembangkan solusi IT yang inovatif dan aman.","Mengembangkan talenta digital profesional yang berintegritas.","Membangun kemitraan strategis yang berdampak sosial."];
  const values = [["Amanah","Kepercayaan dijaga dalam setiap data, dana, dan janji kerja."],["Integritas","Jujur pada proses, angka, dan hasil yang dilaporkan."],["Perjuangan","Bertumbuh bersama organisasi yang kami dampingi."],["Profesionalitas","Sistem kerja tertata dan dapat dipertanggungjawabkan."]];
  return `
  <section class="page-hero">
    <p class="eyebrow">Tentang Kami</p>
    <h1>Ekosistem profesional untuk kebaikan yang berkelanjutan</h1>
    <p class="lead">PT. Digital Power Talent adalah mitra transformasi digital bagi yayasan, organisasi sosial, lembaga, dan bisnis — dengan fokus digital fundraising, digital marketing, serta konsultasi dan solusi IT.</p>
  </section>
  <section class="section section-tight">
    <div class="split">
      <div class="prose">
        <h2>Cerita asal</h2>
        <p>Perusahaan ini berawal dari kebutuhan sebuah yayasan pesantren akan tata kelola sumber daya manusia dan imbalan tim yang lebih tertata serta berkeadilan. Kebutuhan itu mendorong lahirnya PT. Digital Power Talent Management sebagai wadah profesional untuk membantu yayasan menyeimbangkan misi sosial, sistem kerja, pendapatan, dan pengelolaan tim.</p>
        <p>Dari sana, layanan kami berkembang: fundraising digital yang manusiawi, marketing berbasis data, dan solusi IT yang aman — untuk organisasi yang ingin bertumbuh tanpa kehilangan nilai.</p>
        <h2>Visi</h2>
        <p>Menjadi ekosistem profesional, tepercaya, dan berintegritas untuk kebaikan melalui fundraising yang manusiawi, berhati nurani, dan berkelanjutan.</p>
        <h2>Misi</h2>
        <ul>${missions.map(m=>`<li>${m}</li>`).join("")}</ul>
      </div>
      <div>${statsBlock()}</div>
    </div>
  </section>
  <section class="section section-tight">
    <p class="eyebrow reveal">Nilai Inti</p>
    <h2 class="reveal">Empat nilai yang kami pegang</h2>
    <div class="values" style="margin-top:42px">
      ${values.map(([v,d])=>`<div class="value-card reveal"><h3>${v}</h3><p>${d}</p></div>`).join("")}
    </div>
  </section>
  <section class="section section-tight">
    <p class="eyebrow reveal">Tim</p>
    <h2 class="reveal">Pimpinan operasional</h2>
    <div class="team-card reveal" style="margin-top:26px">
      <div class="avatar" aria-hidden="true">S</div>
      <div><h3 style="margin-bottom:4px">Sugianto, S.M</h3><p style="color:var(--ink-soft);margin:0">Direktur Operasional</p></div>
    </div>
  </section>
  ${ctaBand()}`;
}

function viewLayanan(){
  const blocks = [
    ["fundraising","Digital Fundraising","Mengubah niat baik menjadi donasi yang masuk secara tertata dan dapat dipertanggungjawabkan.",["Konsultasi strategi fundraising digital berbasis data","Landing page donasi dengan optimasi konversi","Kampanye iklan media sosial dan Google Ads","Integrasi payment gateway: QRIS, transfer bank, e-wallet","Laporan dan analitik fundraising real-time"]],
    ["marketing","Digital Marketing","Konten dan kampanye yang dirancang dari data, bukan sekadar ramai.",["Social media management dan pembuatan konten","Branding dan identitas visual","Campaign management Meta Ads, Google Ads, dan TikTok Ads","Copywriting, desain, dan video pendek","Analitik dan laporan kampanye"]],
    ["it","Konsultasi & IT Solutions","Fondasi teknologi yang aman agar organisasi bisa fokus pada misinya.",["Konsultasi keamanan informasi dan keamanan siber","Identitas digital: domain, email, sertifikat SSL","Pengolahan data dan business intelligence","IT support dan pengelolaan infrastruktur","Pengembangan website dan aplikasi web"]]
  ];
  return `
  <section class="page-hero">
    <p class="eyebrow">Layanan</p>
    <h1>Tiga layanan utama, satu tujuan: bertumbuh tertata</h1>
    <p class="lead">Setiap layanan dapat berdiri sendiri atau digabungkan menjadi sistem pertumbuhan yang utuh.</p>
  </section>
  <section class="section section-tight">
    <div class="grid-3">
      ${blocks.map(([icon,title,desc,items])=>`<article class="card reveal">
        <div class="card-icon">${ICONS[icon]}</div><h3>${title}</h3><p>${desc}</p>
        <ul>${items.map(i=>`<li>${i}</li>`).join("")}</ul>
        <div class="card-foot"><a class="btn btn-ghost btn-sm" href="#/produk-jasa">Lihat Paket &amp; Harga</a></div>
      </article>`).join("")}
    </div>
  </section>
  ${ctaBand()}`;
}

let activeFilter = "All";
function viewProduk(){
  const list = SERVICES.filter(s => activeFilter==="All" || s.cat===activeFilter);
  return `
  <section class="page-hero">
    <p class="eyebrow">Produk Jasa</p>
    <h1>Katalog layanan dan harga yang transparan</h1>
    <p class="lead">13 paket layanan dengan fitur dan satuan harga yang jelas. Masukkan ke daftar minat, lalu konfirmasi kebutuhan Anda bersama tim kami.</p>
  </section>
  <section class="section section-tight">
    <div class="filter-row" role="group" aria-label="Filter kategori layanan">
      ${CATEGORIES.map(c=>`<button type="button" class="chip${c===activeFilter?" active":""}" data-filter="${esc(c)}" aria-pressed="${c===activeFilter}">${esc(c)}</button>`).join("")}
    </div>
    ${list.length
      ? `<div class="grid-3">${list.map(serviceCard).join("")}</div>`
      : `<div class="empty-state"><h3>Belum ada layanan pada kategori ini</h3><p>Silakan pilih kategori lain atau hubungi kami untuk kebutuhan khusus.</p></div>`}
    <p style="color:var(--ink-soft);margin-top:26px">Catatan: angka potensi pada paket Marketer adalah potensi, bukan jaminan hasil. Hasil akhir bergantung pada kesiapan program, audiens, dan konsistensi kampanye.</p>
  </section>
  ${ctaBand()}`;
}

function viewProdukDetail(slug){
  const s = SERVICES.find(x=>x.slug===slug);
  if(!s) return viewNotFound();
  const related = SERVICES.filter(x=>x.cat===s.cat && x.slug!==s.slug).slice(0,3);
  return `
  <section class="page-hero">
    <p class="eyebrow">${esc(s.cat)}</p>
    <h1>${esc(s.name)}</h1>
    <p class="lead">${esc(s.desc)}</p>
  </section>
  <section class="section section-tight">
    <div class="split">
      <div class="prose">
        <h2>Yang Anda dapatkan</h2>
        <ul>${s.features.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>
        <h2>Cara memulai</h2>
        <p>Masukkan paket ini ke daftar minat atau langsung konsultasikan kebutuhan organisasi Anda. Tim kami akan menilai kesesuaian paket dan menyusun langkah berikutnya secara transparan.</p>
      </div>
      <aside class="cart-summary reveal">
        <span class="tag">${esc(s.cat)}</span>
        <p class="price">${rupiah(s.price)}<small>${esc(s.unit)}</small></p>
        <button class="btn btn-primary" type="button" data-add="${s.slug}">+ Masukkan Daftar Minat</button>
        <a class="btn btn-ghost" href="${WA}?text=${encodeURIComponent("Halo DPT, saya ingin bertanya tentang paket " + s.name + ".")}" target="_blank" rel="noopener">Tanya Paket Ini</a>
        <a href="#/produk-jasa">← Kembali ke katalog</a>
      </aside>
    </div>
    ${related.length ? `<h2 style="margin-top:68px">Layanan terkait</h2><div class="grid-3" style="margin-top:26px">${related.map(serviceCard).join("")}</div>` : ""}
  </section>
  ${ctaBand()}`;
}

function viewCart(){
  const items = Object.entries(cart).map(([slug,qty])=>({s:SERVICES.find(x=>x.slug===slug),qty})).filter(x=>x.s);
  const total = items.reduce((a,{s,qty})=>a+s.price*qty,0);
  if(!items.length){
    return `<section class="page-hero"><p class="eyebrow">Daftar Minat</p><h1>Daftar minat Anda masih kosong</h1>
      <p class="lead">Jelajahi katalog layanan dan masukkan paket yang sesuai kebutuhan organisasi Anda.</p></section>
      <section class="section section-tight"><div class="empty-state">
        <h3>Belum ada paket dipilih</h3><p>Harga dan fitur setiap paket tampil transparan di katalog.</p>
        <a class="btn btn-primary" href="#/produk-jasa">Lihat Katalog Layanan</a></div></section>`;
  }
  const waText = "Halo DPT, saya berminat dengan paket berikut:\n" +
    items.map(({s,qty})=>`- ${s.name} x${qty} (${rupiah(s.price)}${s.unit})`).join("\n") +
    `\nEstimasi total awal: ${rupiah(total)}\nMohon info langkah berikutnya.`;
  return `
  <section class="page-hero">
    <p class="eyebrow">Daftar Minat</p>
    <h1>Paket yang Anda minati</h1>
    <p class="lead">Periksa kembali pilihan Anda, lalu kirim konfirmasi ke tim kami. Pembayaran dan ruang lingkup final disepakati bersama sebelum pengerjaan.</p>
  </section>
  <section class="section section-tight">
    <div class="split">
      <div class="cart-list">
        ${items.map(({s,qty})=>`<article class="cart-item">
          <div><span class="tag">${esc(s.cat)}</span><h3>${esc(s.name)}</h3>
          <p style="color:var(--ink-soft);margin:0">${rupiah(s.price)}${esc(s.unit)}</p></div>
          <div class="qty" aria-label="Jumlah ${esc(s.name)}">
            <button type="button" data-dec="${s.slug}" aria-label="Kurangi ${esc(s.name)}">−</button>
            <output>${qty}</output>
            <button type="button" data-inc="${s.slug}" aria-label="Tambah ${esc(s.name)}">+</button>
          </div>
          <div class="cart-price"><p class="price" style="font-size:20px">${rupiah(s.price*qty)}</p>
          <button type="button" class="chip" data-remove="${s.slug}">Hapus</button></div>
        </article>`).join("")}
      </div>
      <aside class="cart-summary reveal">
        <h3 style="margin:0">Ringkasan</h3>
        <div class="row"><span>Jumlah paket</span><strong>${cartCount()}</strong></div>
        <div class="row total"><span>Estimasi total awal</span><span>${rupiah(total)}</span></div>
        <p style="color:var(--ink-soft);margin:0">Estimasi mengikuti harga katalog dan satuan masing-masing paket. Pajak/biaya dan jadwal pembayaran dikonfirmasi tim kami sebelum kesepakatan.</p>
        <a class="btn btn-primary" href="${WA}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener">Konfirmasi via WhatsApp</a>
        <a class="btn btn-ghost" href="#/produk-jasa">Tambah Paket Lain</a>
      </aside>
    </div>
  </section>`;
}

function viewBlog(){
  return `<section class="page-hero"><p class="eyebrow">Blog</p>
    <h1>Catatan untuk organisasi yang bertumbuh</h1>
    <p class="lead">Panduan praktis seputar fundraising digital, marketing berbasis data, dan keamanan IT.</p></section>
    <section class="section section-tight"><div class="grid-3">${ARTICLES.map(articleCard).join("")}</div></section>
    ${ctaBand()}`;
}
function viewBlogDetail(slug){
  const a = ARTICLES.find(x=>x.slug===slug);
  if(!a) return viewNotFound();
  const others = ARTICLES.filter(x=>x.slug!==slug);
  return `<section class="page-hero"><p class="eyebrow">${esc(a.cat)}</p>
    <h1 style="max-width:24ch">${esc(a.title)}</h1>
    <p class="lead">${esc(a.excerpt)}</p><p class="blog-meta">${esc(a.date)} · PT. Digital Power Talent</p></section>
    <section class="section section-tight"><div class="prose">
      ${a.body.map(p=>`<p>${esc(p)}</p>`).join("")}
      <p style="margin-top:42px"><a class="btn btn-primary btn-sm" href="${WA}" target="_blank" rel="noopener">Diskusikan Kebutuhan Anda</a></p>
    </div>
    <h2 style="margin-top:68px">Artikel lain</h2>
    <div class="grid-3" style="margin-top:26px">${others.map(articleCard).join("")}</div></section>`;
}

function viewFaq(){
  return `<section class="page-hero"><p class="eyebrow">FAQ</p>
    <h1>Pertanyaan yang sering diajukan</h1>
    <p class="lead">Belum menemukan jawaban? Tim kami siap membantu melalui WhatsApp atau form kontak.</p></section>
    <section class="section section-tight"><div class="faq-list">
      ${FAQS.map((f,i)=>`<div class="faq-item reveal">
        <button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a-${i}">${esc(f.q)}
          <span class="chev"><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></span></button>
        <div class="faq-a" id="faq-a-${i}"><p>${esc(f.a)}</p></div></div>`).join("")}
    </div></section>${ctaBand()}`;
}

function viewKontak(){
  return `<section class="page-hero"><p class="eyebrow">Kontak</p>
    <h1>Mari mulai dari percakapan</h1>
    <p class="lead">Ceritakan kebutuhan organisasi Anda. Kami membalas pada jam operasional Senin–Jumat, 09.00–17.00 WIB.</p></section>
    <section class="section section-tight"><div class="split">
      <form id="leadForm" class="form-grid" novalidate>
        <div class="field"><label for="f-nama">Nama</label><input id="f-nama" name="nama" required autocomplete="name" placeholder="Nama Anda"></div>
        <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" required autocomplete="email" placeholder="nama@organisasi.org"></div>
        <div class="field"><label for="f-wa">Nomor WhatsApp</label><input id="f-wa" name="wa" required autocomplete="tel" placeholder="08xxxxxxxxxx"></div>
        <div class="field"><label for="f-subjek">Subjek</label>
          <select id="f-subjek" name="subjek">
            <option>Konsultasi Digital Fundraising</option><option>Konsultasi Digital Marketing</option>
            <option>Konsultasi IT Solutions</option><option>Kemitraan</option><option>Lainnya</option>
          </select></div>
        <div class="field full"><label for="f-pesan">Pesan</label><textarea id="f-pesan" name="pesan" required placeholder="Ceritakan kebutuhan organisasi Anda…"></textarea></div>
        <div class="field full"><button class="btn btn-primary" type="submit">Kirim via WhatsApp</button>
        <p style="color:var(--ink-soft);margin:0">Form ini membuka WhatsApp dengan pesan yang sudah terisi. Data tidak disimpan di website ini.</p></div>
      </form>
      <aside class="contact-card reveal">
        <h3>Hubungi langsung</h3>
        <p><strong>Email</strong><br><a href="mailto:admin@digitalpowertalent.com">admin@digitalpowertalent.com</a></p>
        <p><strong>Telepon / WhatsApp</strong><br><a href="${WA}" target="_blank" rel="noopener">0853-8507-7350</a></p>
        <p><strong>Alamat kantor</strong><br>Office Way Kopi, Greenwood Residence, Jl. Raya Kalisuren, Kalisuren, Kec. Tajur Halang, Kabupaten Bogor, Jawa Barat 16320</p>
        <p><strong>Jam operasional</strong><br>Senin–Jumat, 09.00–17.00 WIB</p>
        <p><a class="btn btn-ghost btn-sm" href="https://maps.app.goo.gl/BbuGFA8SeDZp46A99" target="_blank" rel="noopener">Buka di Google Maps</a></p>
        <p><strong>Instagram</strong><br><a href="https://www.instagram.com/digitalpowertalent/" target="_blank" rel="noopener">@digitalpowertalent</a></p>
      </aside>
    </div></section>`;
}

function viewLegal(title){
  return `<section class="page-hero"><p class="eyebrow">Legal</p><h1>${title}</h1></section>
    <section class="section section-tight">
      <div class="legal-note reveal"><h3>Belum ada isi resmi</h3>
      <p style="margin:0;color:var(--ink-soft)">Halaman ini disiapkan agar tautan legal tidak error. Isi resmi ${title} akan diterbitkan setelah disahkan perusahaan. Untuk pertanyaan, hubungi <a href="mailto:admin@digitalpowertalent.com">admin@digitalpowertalent.com</a>.</p></div>
    </section>`;
}
function viewNotFound(){
  return `<section class="page-hero"><p class="eyebrow">404</p><h1>Halaman tidak ditemukan</h1>
    <p class="lead">Alamat yang Anda tuju tidak tersedia. Kembali ke beranda atau jelajahi layanan kami.</p>
    <p><a class="btn btn-primary" href="#/">Ke Beranda</a></p></section>`;
}

/* ================= router ================= */
const ROUTES = [
  {re:/^\/?$/, nav:"home", title:"PT. Digital Power Talent — Digital Fundraising, Marketing & IT Solutions", view:viewHome},
  {re:/^\/tentang$/, nav:"tentang", title:"Tentang Kami — PT. Digital Power Talent", view:viewTentang},
  {re:/^\/layanan$/, nav:"layanan", title:"Layanan — PT. Digital Power Talent", view:viewLayanan},
  {re:/^\/produk-jasa$/, nav:"produk", title:"Produk Jasa — PT. Digital Power Talent", view:viewProduk},
  {re:/^\/produk-jasa\/([\w-]+)$/, nav:"produk", title:"Detail Layanan — PT. Digital Power Talent", view:m=>viewProdukDetail(m[1])},
  {re:/^\/daftar-minat$/, nav:"", title:"Daftar Minat — PT. Digital Power Talent", view:viewCart},
  {re:/^\/blog$/, nav:"blog", title:"Blog — PT. Digital Power Talent", view:viewBlog},
  {re:/^\/blog\/([\w-]+)$/, nav:"blog", title:"Artikel — PT. Digital Power Talent", view:m=>viewBlogDetail(m[1])},
  {re:/^\/faq$/, nav:"faq", title:"FAQ — PT. Digital Power Talent", view:viewFaq},
  {re:/^\/kontak$/, nav:"kontak", title:"Kontak — PT. Digital Power Talent", view:viewKontak},
  {re:/^\/syarat-ketentuan$/, nav:"", title:"Syarat & Ketentuan — PT. Digital Power Talent", view:()=>viewLegal("Syarat & Ketentuan")},
  {re:/^\/disclaimer$/, nav:"", title:"Disclaimer — PT. Digital Power Talent", view:()=>viewLegal("Disclaimer Sistem")},
  {re:/^\/privasi$/, nav:"", title:"Kebijakan Privasi — PT. Digital Power Talent", view:()=>viewLegal("Kebijakan Privasi")}
];
function currentPath(){
  const h = location.hash.replace(/^#/, "");
  return h === "" ? "/" : h;
}
function render(){
  const path = currentPath();
  let matched = null, m = null;
  for(const r of ROUTES){ const mm = path.match(r.re); if(mm){ matched = r; m = mm; break; } }
  const main = $("#main");
  document.body.classList.toggle("route-home", path === "/");
  if(matched){ document.title = matched.title; main.innerHTML = matched.view(m); }
  else { document.title = "Halaman Tidak Ditemukan — PT. Digital Power Talent"; main.innerHTML = viewNotFound(); }
  main.classList.remove("view-enter"); void main.offsetWidth; main.classList.add("view-enter");
  $$(".main-nav a[data-nav]").forEach(a=>a.classList.toggle("active", !!matched && a.dataset.nav===matched.nav));
  closeMenu();
  window.scrollTo({top:0, behavior:"instant"});
  bindView(); initReveal(); initCounters(); initHeroParticles(); initRoomScroll();
}
function bindView(){
  $$("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(b.dataset.add)));
  $$("[data-filter]").forEach(b=>b.addEventListener("click",()=>{ activeFilter = b.dataset.filter; render(); }));
  $$("[data-door-filter]").forEach(a=>a.addEventListener("click",()=>{ activeFilter = a.dataset.doorFilter; if(currentPath()==="/produk-jasa") render(); }));
  $$("[data-inc]").forEach(b=>b.addEventListener("click",()=>{ cart[b.dataset.inc]++; saveCart(); render(); }));
  $$("[data-dec]").forEach(b=>b.addEventListener("click",()=>{
    const slug = b.dataset.dec; cart[slug]--;
    if(cart[slug] <= 0) delete cart[slug];
    saveCart(); render();
  }));
  $$("[data-remove]").forEach(b=>b.addEventListener("click",()=>{ delete cart[b.dataset.remove]; saveCart(); render(); toast("Paket dihapus dari daftar minat."); }));
  $$(".faq-q").forEach(btn=>btn.addEventListener("click",()=>{
    const item = btn.closest(".faq-item"), ans = item.querySelector(".faq-a");
    const open = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    ans.style.maxHeight = open ? ans.scrollHeight + "px" : "0px";
  }));
  const form = $("#leadForm");
  if(form) form.addEventListener("submit", e=>{
    e.preventDefault();
    const fd = new FormData(form);
    const nama = String(fd.get("nama")||"").trim(), email = String(fd.get("email")||"").trim(),
          wa = String(fd.get("wa")||"").trim(), subjek = String(fd.get("subjek")||""),
          pesan = String(fd.get("pesan")||"").trim();
    if(!nama || !email || !wa || !pesan){ toast("Mohon lengkapi nama, email, WhatsApp, dan pesan."); return; }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ toast("Format email belum benar."); return; }
    const text = `Halo DPT, saya ${nama}.\nSubjek: ${subjek}\nEmail: ${email}\nWhatsApp: ${wa}\n\n${pesan}`;
    window.open(`${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
}

/* ================= reveal & counters ================= */
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let revealIO = null;
function initReveal(){
  const els = $$(".reveal:not(.in)");
  if(reduced || !("IntersectionObserver" in window)){ els.forEach(el=>el.classList.add("in")); return; }
  if(revealIO) revealIO.disconnect();
  revealIO = new IntersectionObserver(entries=>{
    entries.forEach((en,i)=>{ if(en.isIntersecting){ setTimeout(()=>en.target.classList.add("in"), i*70); revealIO.unobserve(en.target); } });
  }, {threshold:.12});
  els.forEach(el=>revealIO.observe(el));
}
function initCounters(){
  $$("[data-count]").forEach(el=>{
    const target = +el.dataset.count;
    if(reduced){ el.textContent = target; return; }
    const io = new IntersectionObserver(entries=>{
      if(!entries[0].isIntersecting) return;
      io.disconnect();
      const start = performance.now(), dur = 1300;
      const tick = now => {
        const p = Math.min(1, (now-start)/dur);
        el.textContent = Math.round(target * (1-Math.pow(1-p,3)));
        if(p<1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, {threshold:.4});
    io.observe(el);
  });
}

/* ================= header: menu, tema, bahasa ================= */
function closeMenu(){
  $("#mainNav").classList.remove("open");
  $("#menuBtn").setAttribute("aria-expanded","false");
}
addEventListener("scroll", ()=>{ $("#siteHeader").classList.toggle("scrolled", scrollY > 24); }, {passive:true});
$("#menuBtn").addEventListener("click", ()=>{
  const nav = $("#mainNav"), open = nav.classList.toggle("open");
  $("#menuBtn").setAttribute("aria-expanded", open);
});
function applyTheme(theme){
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("dpt-theme", theme);
}
applyTheme(localStorage.getItem("dpt-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
$("#themeBtn").addEventListener("click", ()=>{
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});
function applyLang(){
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el=>{ el.textContent = t(el.dataset.i18n); });
  $("#langBtn").textContent = lang === "id" ? "EN" : "ID";
  localStorage.setItem("dpt-lang", lang);
}
$("#langBtn").addEventListener("click", ()=>{
  lang = lang === "id" ? "en" : "id";
  applyLang(); render();
  toast(lang === "en" ? "Navigation & hero switched to English." : "Navigasi & hero kembali ke Bahasa Indonesia.");
});

/* ================= chatbot rule-based ================= */
const CHAT_RULES = [
  {k:["harga","biaya","tarif","paket","price","cost"], a:"Harga paket kami transparan di katalog Produk Jasa, mulai Rp2.000.000/bulan untuk Marketer Basic dan Customer Service Basic. Buka menu Produk Jasa untuk melihat 13 paket beserta fitur dan satuan harganya."},
  {k:["fundraising","donasi","donatur","zakat","infak","sedekah"], a:"Layanan Digital Fundraising kami meliputi strategi berbasis data, landing page donasi, kampanye iklan, integrasi payment gateway (QRIS, transfer, e-wallet), dan laporan real-time. Paket setup platform mulai Rp5.000.000/proyek skala kecil."},
  {k:["marketing","iklan","ads","sosial media","instagram","konten","branding"], a:"Digital Marketing kami mencakup social media management, branding, campaign Meta/Google/TikTok Ads, copywriting, desain, video pendek, dan analitik. Paket Social Media Management mulai Rp3.500.000/bulan."},
  {k:["it","keamanan","website","aplikasi","sistem","data","server"], a:"Konsultasi & IT Solutions kami meliputi keamanan informasi, identitas digital (domain, email, SSL), pengolahan data, IT support, dan pengembangan website/aplikasi. Konsultasi IT & Keamanan Data mulai Rp4.000.000/proyek."},
  {k:["kontak","hubungi","whatsapp","wa","email","telepon","alamat","lokasi","kantor"], a:"Anda bisa menghubungi kami di WhatsApp 0853-8507-7350 atau email admin@digitalpowertalent.com, Senin–Jumat 09.00–17.00 WIB. Kantor kami di Office Way Kopi, Greenwood Residence, Jl. Raya Kalisuren, Tajur Halang, Kabupaten Bogor 16320."},
  {k:["karier","karir","lowongan","kerja","loker","job"], a:"Lowongan resmi kami ada di portal karier: " + CAREER_URL + " — silakan cek posisi yang sedang dibuka di sana."},
  {k:["mulai","konsultasi","daftar","order","pesan","kerjasama","kerja sama"], a:"Untuk memulai, konsultasi awal gratis bisa melalui WhatsApp atau form di halaman Kontak. Kami akan menilai kebutuhan dan potensi organisasi Anda, lalu menyusun strategi yang terukur."},
  {k:["bayar","pembayaran","transfer","qris","cicil","milestone"], a:"Model pembayaran tersedia bulanan, berbasis proyek, atau milestone untuk proyek besar. Rincian final disepakati bersama tim kami sebelum pengerjaan dimulai."},
  {k:["laporan","report","kpi","dashboard","real-time","realtime"], a:"Laporan kami berkala dan terukur: KPI mingguan/bulanan, dashboard fundraising real-time, dan transparansi progres untuk proyek IT."},
  {k:["halo","hai","hello","assalamualaikum","pagi","siang","sore","malam"], a:"Halo, selamat datang di PT. Digital Power Talent. Saya bisa membantu info layanan, harga, kontak, dan karier. Silakan tanya, atau pilih topik di bawah."},
  {k:["terima kasih","makasih","thanks"], a:"Sama-sama. Bila perlu diskusi lebih dalam, tim kami siap di WhatsApp 0853-8507-7350 pada jam operasional."}
];
const CHAT_FALLBACK = "Untuk pertanyaan itu, tim kami yang paling tepat menjawab agar tidak salah info. Silakan lanjut ke WhatsApp 0853-8507-7350 (Senin–Jumat 09.00–17.00 WIB) atau isi form di halaman Kontak.";
let chatOpened = false;
function chatAdd(text, who){
  const log = $("#chatLog");
  const div = document.createElement("div");
  div.className = "msg " + who;
  div.innerHTML = "<p></p>";
  div.querySelector("p").textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}
function chatAnswer(q){
  const s = q.toLowerCase();
  for(const r of CHAT_RULES){ if(r.k.some(k=>s.includes(k))) return r.a; }
  return CHAT_FALLBACK;
}
function openChat(open){
  const panel = $("#chatPanel"), fab = $("#chatFab");
  panel.hidden = !open;
  fab.setAttribute("aria-expanded", open);
  if(open && !chatOpened){
    chatOpened = true;
    chatAdd("Halo, saya asisten Digital Power Talent. Tanyakan layanan, harga, kontak, atau karier — saya jawab secepatnya.", "bot");
    const quick = $("#chatQuick");
    ["Harga paket","Digital Fundraising","Kontak & alamat","Lowongan karier"].forEach(label=>{
      const b = document.createElement("button");
      b.type = "button"; b.textContent = label;
      b.addEventListener("click", ()=>{ chatAdd(label,"user"); setTimeout(()=>chatAdd(chatAnswer(label),"bot"), 350); });
      quick.appendChild(b);
    });
  }
  if(open) setTimeout(()=>$("#chatInput").focus(), 60);
}
$("#chatFab").addEventListener("click", ()=>openChat($("#chatPanel").hidden));
$("#chatClose").addEventListener("click", ()=>openChat(false));
$("#chatForm").addEventListener("submit", e=>{
  e.preventDefault();
  const input = $("#chatInput"), q = input.value.trim();
  if(!q) return;
  chatAdd(q, "user"); input.value = "";
  setTimeout(()=>chatAdd(chatAnswer(q), "bot"), 400);
});
document.addEventListener("keydown", e=>{
  if(e.key === "Escape"){ openChat(false); closeMenu(); }
});

/* Efek cahaya kursor dihapus atas permintaan Arief karena membuat web lag. */
(function ambient(){
  const cv = $("#ambient");
  if(cv) cv.remove();
})();

/* ============ glyph partikel logo tD: DIAM di tengah seperti matahari ============
   Kamera/ruangan yang mengorbit saat scroll. Logo tidak yaw/pitch/tilt/
   parallax/bergeser/berubah skala karena scroll atau mouse; partikel hanya
   bergerak saat diacak pointer lalu pulang ke titik tetap yang sama. */
let heroParticleCleanup = null;
let roomProgressValue = 0;
function initHeroParticles(){
  if(heroParticleCleanup){ heroParticleCleanup(); heroParticleCleanup = null; }
  const canvas = document.querySelector(".hero-particle-logo");
  if(!canvas) return;
  const wrap = canvas.parentElement, fallback = wrap.querySelector(".particle-fallback");
  const ctx = canvas.getContext("2d");
  let points = [], raf = null, visible = true, destroyed = false, last = performance.now();
  let W=0, H=0;
  let px=-9999, py=-9999, pvx=0, pvy=0, pActive=false, lastPointer=0;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function build(img){
    const sw=220, sh=Math.round(sw*img.naturalHeight/img.naturalWidth);
    const off=document.createElement("canvas"); off.width=sw; off.height=sh;
    const octx=off.getContext("2d",{willReadFrequently:true});
    octx.drawImage(img,0,0,sw,sh);
    let data; try{ data=octx.getImageData(0,0,sw,sh).data; }catch{ return false; }
    // Sampel GRID LURUS teratur (bukan langkah row-major: itu membuat
    // pita diagonal/moire sehingga logo tampak bergelombang/miring).
    // Home position persis piksel logo, ukuran titik seragam, tanpa acak.
    const grid = innerWidth<680 ? 3 : 2;
    points=[];
    for(let y=0;y<sh;y+=grid) for(let x=0;x<sw;x+=grid){
      const i=(y*sw+x)*4, a=data[i+3];
      if(a<=90) continue;
      const red=data[i]>data[i+1]*1.18 && data[i]>data[i+2]*1.1;
      points.push({hx:x/sw-.5,hy:y/sh-.5,dx:0,dy:0,vx:0,vy:0,red,size:grid===2?1.55:1.35,alpha:1});
    }
    return points.length>=80;
  }
  function resize(){
    const rect=wrap.getBoundingClientRect(), dpr=Math.min(1.5,devicePixelRatio||1);
    W=Math.max(220,rect.width); H=Math.max(180,rect.height);
    canvas.width=Math.round(W*dpr); canvas.height=Math.round(H*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    if(reduced) draw(performance.now(),0);
  }
  function draw(now,dt){
    if(!points.length) return;
    // Posisi + skala konstan selama stage (hanya berubah bila viewport resize).
    const scale=Math.min(Math.max(W*.30,240),H*.54,560), ox=W*.5, oy=H*.45;
    ctx.clearRect(0,0,W,H);
    // fisika acak: dorong + pusaran dari pointer, spring-damper pulang
    if(!reduced && dt>0){
      const idleMs = pActive ? now-lastPointer : 9999;
      const homeRamp = clamp((idleMs-250)/450,0,1);
      // Pulang nyaris critical-damped (redaman ~2*sqrt(spring)) agar
      // tidak berosilasi bergelombang; settle eksponensial + snap di akhir
      // membuat bentuk tD crisp persis home position.
      const spring=42+58*homeRamp, dampF=Math.exp(-dt*(7+11*homeRamp));
      const settle = idleMs>800 ? Math.exp(-dt*9) : 1;
      const maxV=1.03, maxD=.27;
      for(const p of points){
        const hx=ox+p.hx*scale, hy=oy+p.hy*scale*.78;
        const sx=hx+p.dx*scale, sy2=hy+p.dy*scale;
        if(pActive && idleMs<90){
          const ddx=sx-px, ddy=sy2-py, dist=Math.hypot(ddx,ddy), R=Math.min(W,H)*.23;
          const pointerSpeed=Math.hypot(pvx,pvy);
          if(dist<R && dist>0.01 && pointerSpeed>90){
            const fall=(1-dist/R), speed=Math.min(1.7,pointerSpeed/900);
            const push=fall*(.28+speed*1.15)*.75;
            p.vx += ((ddx/dist)*push*1.55 + (-ddy/dist)*fall*speed*1.05)*dt + pvx*fall*dt*.00034;
            p.vy += ((ddy/dist)*push*1.55 + (ddx/dist)*fall*speed*1.05)*dt + pvy*fall*dt*.00034;
          }
        }
        p.vx += (-spring*p.dx)*dt; p.vy += (-spring*p.dy)*dt;
        p.vx*=dampF; p.vy*=dampF;
        const vm=Math.hypot(p.vx,p.vy); if(vm>maxV){ p.vx*=maxV/vm; p.vy*=maxV/vm; }
        p.dx+=p.vx*dt; p.dy+=p.vy*dt;
        if(settle<1){ p.dx*=settle; p.dy*=settle; }
        const dm=Math.hypot(p.dx,p.dy);
        if(dm>maxD){ p.dx*=maxD/dm; p.dy*=maxD/dm; }
        if(idleMs>800 && dm<.0025 && Math.hypot(p.vx,p.vy)<.02){
          p.dx=0; p.dy=0; p.vx=0; p.vy=0;
        }
      }
      pvx*=Math.exp(-dt*7); pvy*=Math.exp(-dt*7);
      if(idleMs>250) pActive=false;
    }
    // Proyeksi datar tetap persis bentuk logo: tanpa yaw/pitch/perspektif,
    // tanpa variasi acak ukuran/alpha yang mengaburkan tepi huruf.
    for(const p of points){
      ctx.globalAlpha=p.alpha;
      ctx.fillStyle=p.red ? "#ff6a5e" : "#54e39a";
      ctx.beginPath();
      ctx.arc(ox+(p.hx+p.dx)*scale, oy+(p.hy+p.dy)*scale*.78, p.size, 0, Math.PI*2);
      ctx.fill();
    }
    ctx.globalAlpha=1;
  }
  function frame(now){
    raf=null;
    if(destroyed || !visible || document.hidden) return;
    const dt=Math.min(.05,(now-last)/1000); last=now;
    draw(now,dt);
    raf=requestAnimationFrame(frame);
  }
  function startFrame(){
    if(reduced || destroyed || raf || !visible || document.hidden || !points.length) return;
    last=performance.now(); raf=requestAnimationFrame(frame);
  }
  const onMove=e=>{
    // Pointer hanya mengacak partikel; tidak menggerakkan logo sebagai kesatuan.
    const rect=canvas.getBoundingClientRect(), now=performance.now();
    const nx=e.clientX-rect.left, ny=e.clientY-rect.top;
    if(pActive && now>lastPointer){
      const k=1000/Math.max(8,now-lastPointer);
      pvx=pvx*.55+(nx-px)*k*.45; pvy=pvy*.55+(ny-py)*k*.45;
    }
    px=nx; py=ny; pActive=true; lastPointer=now;
  };
  const onLeave=()=>{ pActive=false; };
  const io=new IntersectionObserver(en=>{visible=en[0].isIntersecting; startFrame();},{threshold:.05});
  io.observe(wrap);
  const img=new Image();
  img.onload=()=>{
    if(destroyed) return;
    if(build(img)){ wrap.classList.add("particles-ready"); resize(); startFrame(); }
  };
  img.onerror=()=>wrap.classList.remove("particles-ready");
  img.src="logo-dpt.webp";
  resize();
  if(!reduced){
    addEventListener("pointermove",onMove,{passive:true});
    document.addEventListener("visibilitychange",startFrame);
    document.documentElement.addEventListener("pointerleave",onLeave);
    addEventListener("resize",resize);
  }
  heroParticleCleanup=()=>{
    destroyed=true; io.disconnect();
    if(raf) cancelAnimationFrame(raf);
    removeEventListener("pointermove",onMove); removeEventListener("resize",resize);
    document.removeEventListener("visibilitychange",startFrame);
    document.documentElement.removeEventListener("pointerleave",onLeave);
  };
}


/* ============ scroll masuk ruangan 3D: satu variabel, transform/opacity saja ============ */
let roomScrollCleanup = null;
const ROOM_FRAMES = 92; // orbit-00..91, jarak sudut antarframe <=2,5°: swap tanpa crossfade tetap halus
function initRoomScroll(){
  if(roomScrollCleanup){ roomScrollCleanup(); roomScrollCleanup = null; }
  const stage = document.querySelector(".room-stage");
  roomProgressValue = 0;
  if(!stage) return;
  const buffers = [...stage.querySelectorAll(".room-frame")];
  const clamp01 = v => Math.max(0, Math.min(1, v));
  const src = i => `assets/ruang3d/orbit-${String(i).padStart(2,"0")}.webp`;
  const loaded = new Array(ROOM_FRAMES).fill(false);
  const loading = new Array(ROOM_FRAMES).fill(false);
  let destroyed = false;
  let current = 0, target = 0, raf = null, visible = true, last = performance.now();
  let front = 0, shown = 0, pending = -1, wantFrame = 0;
  // Progres preload dibaca loader: tombol Masuk menunggu frame siap
  // (dengan batas waktu pengaman di loader agar tidak terkunci selamanya).
  const loadState = {done:0, total:ROOM_FRAMES};
  window.__dptRoomFrames = loadState;

  /* Double-buffer anti-kelipan: frame baru dimuat+di-decode di buffer
     belakang yang tersembunyi; buffer depan (frame lama) tetap tampil
     utuh sampai buffer belakang benar-benar siap, lalu swap visibility
     instan dalam satu rAF. Tidak ada crossfade, tidak ada img kosong/
     hitam, tidak ada reset src pada frame yang sedang tampil. */
  function showFrame(i){
    if(destroyed || buffers.length<2 || i===shown || pending===i) return;
    pending = i;
    const back = buffers[1-front];
    back.src = src(i);
    const ready = ()=>{
      if(destroyed || pending!==i) return;
      if(Math.abs(i-wantFrame) > 2){ pending=-1; if(loaded[wantFrame]) showFrame(wantFrame); return; }
      requestAnimationFrame(()=>{
        if(destroyed || pending!==i) return;
        back.classList.add("is-front");
        buffers[front].classList.remove("is-front");
        front = 1-front; shown = i; pending = -1;
        stage.classList.add("room-render-ready");
        if(wantFrame!==shown && loaded[wantFrame]) showFrame(wantFrame);
      });
    };
    if(back.decode) back.decode().then(ready).catch(()=>{ if(back.complete && back.naturalWidth) ready(); else if(pending===i) pending=-1; });
    else if(back.complete && back.naturalWidth) ready();
  }

  /* Preload SEMUA 92 frame sejak halaman dimuat (selama loader tampil),
     konkurensi terbatas. Objek Image preload dilepas sesudah selesai
     agar bitmap ter-decode tidak menumpuk di memori; yang ditahan hanya
     cache jaringan + dua buffer tampil. */
  const queue = [];
  for(let i=1;i<ROOM_FRAMES;i++) queue.push(i);
  let inFlight = 0;
  function pump(){
    while(!destroyed && inFlight<6 && queue.length){
      const i = queue.shift();
      if(loaded[i] || loading[i]) continue;
      loading[i] = true; inFlight++;
      const im = new Image();
      im.decoding = "async";
      im.onload = ()=>{
        inFlight--; loading[i]=false; loaded[i]=true; loadState.done++;
        if(i===wantFrame) showFrame(i);
        pump();
      };
      im.onerror = ()=>{
        inFlight--; loading[i]=false; loadState.done++;
        pump();
      };
      im.src = src(i);
    }
  }
  function prioritize(i){
    if(loaded[i] || loading[i]) return;
    const at = queue.indexOf(i);
    if(at>0){ queue.splice(at,1); queue.unshift(i); }
    pump();
  }
  // Frame awal dihitung siap hanya sesudah benar-benar termuat.
  const markFirst = ()=>{ if(!loaded[0]){ loaded[0]=true; loadState.done++; } };
  if(buffers[0] && buffers[0].complete && buffers[0].naturalWidth) markFirst();
  else if(buffers[0]){ buffers[0].addEventListener("load", markFirst, {once:true});
    buffers[0].addEventListener("error", markFirst, {once:true}); }
  else markFirst();
  pump();

  function apply(rawP){
    const p = rawP + .18*((rawP*rawP*(3-2*rawP)) - rawP);
    roomProgressValue = p;
    stage.style.setProperty("--room-progress", p.toFixed(4));
    stage.classList.toggle("room-entered", p > .3);
    stage.classList.toggle("room-deep", p > .72);
    // Hanya frame target persis yang boleh tampil; bila belum siap,
    // frame lama ditahan (tidak melompat ke frame terdekat yang
    // menyebabkan kelipan maju-mundur).
    wantFrame = Math.round(p*(ROOM_FRAMES-1));
    if(wantFrame!==shown){
      if(loaded[wantFrame]) showFrame(wantFrame);
      else prioritize(wantFrame);
    }
  }
  function readTarget(){
    const rect = stage.getBoundingClientRect();
    const travel = Math.max(1, rect.height - innerHeight);
    target = clamp01(-rect.top / travel);
  }
  function tick(now){
    raf = null;
    if(destroyed || !visible || document.hidden) return;
    const dt = Math.min(.05, Math.max(.001,(now-last)/1000)); last = now;
    readTarget();
    const k = 1 - Math.exp(-dt*3.2);
    let step = (target-current)*k;
    const maxStep = .20*dt;
    step = Math.max(-maxStep, Math.min(maxStep, step));
    current += step;
    if(Math.abs(target-current) < .00035) current = target;
    apply(current);
    if(current !== target) raf = requestAnimationFrame(tick);
  }
  function requestTick(){
    if(destroyed || raf || !visible || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  readTarget(); current = reduced ? 0 : target;
  apply(reduced ? 0 : current);
  if(reduced){
    prioritize(46);
    const iv = setInterval(()=>{ if(loaded[46]){ wantFrame=46; showFrame(46); clearInterval(iv); } }, 200);
    setTimeout(()=>clearInterval(iv), 6000);
    roomScrollCleanup = ()=>{ destroyed=true; clearInterval(iv); roomProgressValue=0; };
    return;
  }
  const io = new IntersectionObserver(en=>{
    visible = en[0].isIntersecting;
    if(visible) requestTick();
  }, {threshold:0});
  io.observe(stage);
  addEventListener("scroll", requestTick, {passive:true});
  addEventListener("resize", requestTick);
  document.addEventListener("visibilitychange", requestTick);
  requestTick();
  roomScrollCleanup = ()=>{
    destroyed = true; io.disconnect();
    if(raf) cancelAnimationFrame(raf);
    removeEventListener("scroll", requestTick);
    removeEventListener("resize", requestTick);
    document.removeEventListener("visibilitychange", requestTick);
    roomProgressValue = 0;
  };
}

/* ================= gerbang loading sampai masuk beranda ================= */
(function loader(){
  const fill = $("#loaderFill"), pct = $("#loaderPct"), box = $("#loader");
  const bar = $("#loaderBar"), status = $("#loaderStatus"), enter = $("#loaderEnter");
  document.body.classList.add("gate-lock");
  const ready = () => {
    fill.style.width = "100%";
    pct.textContent = "100%";
    bar.setAttribute("aria-valuenow", "100");
    status.textContent = "Siap masuk.";
    box.classList.add("ready");
    setTimeout(() => enter.focus({preventScroll:true}), reduced ? 0 : 240);
  };
  const finish = () => {
    enter.disabled = true;
    box.classList.add("welcoming");
    document.body.classList.add("entered");
    // langsung ke ruangan: scroll orbit + acak partikel aktif sejak klik,
    // sambutan hanya lapisan teks singkat di atas ruangan.
    document.body.classList.remove("gate-lock");
    setTimeout(() => document.body.classList.add("welcomed"), reduced ? 1600 : 2900);
    setTimeout(() => {
      box.classList.add("done");
      box.remove();
    }, reduced ? 60 : 1050);
  };
  enter.addEventListener("click", finish, {once:true});
  box.addEventListener("pointermove", e => {
    box.style.setProperty("--glow-x", e.clientX + "px");
    box.style.setProperty("--glow-y", e.clientY + "px");
  }, {passive:true});
  if(reduced){ ready(); return; }
  let p = 0;
  const startedAt = performance.now();
  const iv = setInterval(() => {
    p = Math.min(100, p + Math.random()*11 + 4);
    // Bar mengikuti kesiapan frame ruangan yang sebenarnya: Masuk baru
    // muncul sesudah 92 frame ter-preload, kecuali lewat 8 detik
    // (frame lama tetap ditahan saat scroll, jadi tetap aman).
    const st = window.__dptRoomFrames;
    const real = st ? st.done/st.total : 1;
    const timedOut = performance.now()-startedAt > 8000;
    const display = timedOut ? p : Math.min(p, 6 + real*94);
    const shownPct = Math.floor(display);
    fill.style.width = display + "%";
    pct.textContent = String(shownPct).padStart(3,"0") + "%";
    bar.setAttribute("aria-valuenow", String(shownPct));
    if(p >= 100 && (real >= 1 || timedOut)){ clearInterval(iv); setTimeout(ready, 220); }
  }, 130);
})();

$("#year").textContent = new Date().getFullYear();
applyLang();
renderCartCount();
render();
addEventListener("hashchange", render);
