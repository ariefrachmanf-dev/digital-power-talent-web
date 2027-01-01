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
      <canvas class="room-gl" aria-hidden="true"></canvas>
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
  bindView(); initReveal(); initCounters(); initRoomStage();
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


/* ============ ruangan WebGL real-time: logo DIAM di ruang, kamera orbit 360 ============
   Frame gambar 92 tidak pernah mulus/true-3D, jadi stage diganti WebGL
   mentah + loader GLB minimal buatan sendiri (tidak ada Three.js lokal di
   workspace dan pihak ketiga tidak diunduh tanpa izin Arief).
   Logo HANYA partikel tD berekstrusi diam di titik tetap di atas
   pedestal (0, 1.98, -1.05), lebar 1,7 m agar utuh dengan ruang
   napas; mesh solid Logo3D_t/Logo3D_D dari GLB dikecualikan di
   encoder kompres dan di loader GLB fallback di bawah. Kamera
   mengorbit elips aman 360 derajat penuh
   mengikuti scroll: depan -> samping -> belakang -> samping -> depan.
   Bila WebGL/GLB gagal, fallback ke frame lama + partikel 2D. */
let roomGLCleanup = null;
function initRoomStage(){
  const stage = document.querySelector(".room-stage");
  if(!stage){ if(heroParticleCleanup){heroParticleCleanup();heroParticleCleanup=null;} if(roomScrollCleanup){roomScrollCleanup();roomScrollCleanup=null;} return; }
  if(roomGLCleanup){ roomGLCleanup(); roomGLCleanup = null; }
  const canvas = stage.querySelector(".room-gl");
  let gl = null;
  try{ gl = canvas && (canvas.getContext("webgl2",{antialias:true,alpha:false}) || canvas.getContext("webgl",{antialias:true,alpha:false})); }catch(e){ gl = null; }
  if(!gl){ initHeroParticles(); initRoomScroll(); return; }
  const isGL2 = typeof WebGL2RenderingContext !== "undefined" && gl instanceof WebGL2RenderingContext;
  if(!isGL2 && !gl.getExtension("OES_element_index_uint")){ initHeroParticles(); initRoomScroll(); return; }

  const LOGO = {x:0, y:1.98, z:-1.05, w:1.7}; // titik diam logo partikel di atas pedestal
  const clamp01 = v => Math.max(0, Math.min(1, v));
  let destroyed = false, visible = true, raf = null, last = performance.now();
  let current = 0, target = 0, glReady = false, fallbackDone = false;
  const loadState = {done:0, total:100};
  window.__dptRoomFrames = loadState;

  /* ---- matriks minimal (column-major) ---- */
  const M = {
    persp(fovy, asp, n, f){ const t=1/Math.tan(fovy/2), d=1/(n-f);
      return new Float32Array([t/asp,0,0,0, 0,t,0,0, 0,0,(f+n)*d,-1, 0,0,2*f*n*d,0]); },
    look(e,c,up){ let zx=e[0]-c[0],zy=e[1]-c[1],zz=e[2]-c[2]; let l=Math.hypot(zx,zy,zz); zx/=l;zy/=l;zz/=l;
      let xx=up[1]*zz-up[2]*zy, xy=up[2]*zx-up[0]*zz, xz=up[0]*zy-up[1]*zx; l=Math.hypot(xx,xy,xz)||1; xx/=l;xy/=l;xz/=l;
      const yx=zy*xz-zz*xy, yy=zz*xx-zx*xz, yz=zx*xy-zy*xx;
      return new Float32Array([xx,yx,zx,0, xy,yy,zy,0, xz,yz,zz,0,
        -(xx*e[0]+xy*e[1]+xz*e[2]), -(yx*e[0]+yy*e[1]+yz*e[2]), -(zx*e[0]+zy*e[1]+zz*e[2]), 1]); },
    mul(a,b){ const o=new Float32Array(16);
      for(let c=0;c<4;c++) for(let r=0;r<4;r++){ let s=0; for(let k=0;k<4;k++) s+=a[k*4+r]*b[c*4+k]; o[c*4+r]=s; }
      return o; },
    trs(t,q,s){ const [x,y,z,w]=q, x2=x+x,y2=y+y,z2=z+z;
      const xx=x*x2,xy=x*y2,xz=x*z2,yy=y*y2,yz=y*z2,zz=z*z2,wx=w*x2,wy=w*y2,wz=w*z2;
      return [ (1-(yy+zz))*s[0],(xy+wz)*s[0],(xz-wy)*s[0],0,
               (xy-wz)*s[1],(1-(xx+zz))*s[1],(yz+wx)*s[1],0,
               (xz+wy)*s[2],(yz-wx)*s[2],(1-(xx+yy))*s[2],0, t[0],t[1],t[2],1 ]; }
  };

  function shader(type, src){ const s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
  function program(vs,fs){ const p=gl.createProgram();
    gl.attachShader(p,shader(gl.VERTEX_SHADER,vs)); gl.attachShader(p,shader(gl.FRAGMENT_SHADER,fs));
    gl.linkProgram(p); if(!gl.getProgramParameter(p,gl.LINK_STATUS)) throw new Error("link"); return p; }

  const roomProg = program(
    `attribute vec3 aPos; attribute vec3 aNor; uniform mat4 uMVP; varying vec3 vNor; varying vec3 vPos;
     void main(){ vNor=aNor; vPos=aPos; gl_Position=uMVP*vec4(aPos,1.0); }`,
    `precision mediump float; varying vec3 vNor; varying vec3 vPos;
     uniform vec3 uBase; uniform vec3 uEmis; uniform vec3 uCam;
     void main(){ vec3 N=normalize(vNor); if(!gl_FrontFacing) N=-N;
       vec3 L1=normalize(vec3(0.0,3.6,-1.0)-vPos);
       vec3 L2=normalize(vec3(-3.0,3.2,2.5)-vPos);
       float d1=max(dot(N,L1),0.0), d2=max(dot(N,L2),0.0);
       float hemi=0.42+0.30*(N.y*0.5+0.5);
       vec3 col=uBase*(hemi+d1*0.95+d2*0.38)+uEmis;
       float dist=length(uCam-vPos);
       float fog=smoothstep(7.0,13.0,dist)*0.35;
       col=mix(col,vec3(0.008,0.045,0.028),fog);
       gl_FragColor=vec4(pow(col,vec3(0.4545)),1.0); }`);
  const ptProg = program(
    `attribute vec3 aPos; attribute vec3 aCol; uniform mat4 uMVP; uniform float uSize; uniform float uH;
     varying vec3 vCol;
     void main(){ vCol=aCol; vec4 mv=uMVP*vec4(aPos,1.0); gl_Position=mv;
       gl_PointSize=clamp(uSize*uH/max(0.4,-mv.z),1.0,9.0); }`,
    `precision mediump float; varying vec3 vCol;
     void main(){ vec2 c=gl_PointCoord-0.5; if(dot(c,c)>0.25) discard;
       gl_FragColor=vec4(vCol,1.0); }`);

  let batches = [];       // {posBuf,norBuf,idxBuf,count,base,emis}
  let pt = null;          // partikel logo 3D
  const camPos = [0,2.1,2.6];

  function accessorData(g, bin, idx){
    const a=g.accessors[idx], bv=g.bufferViews[a.bufferView];
    const comp={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType];
    const ncomp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type];
    const off=(bv.byteOffset||0)+(a.byteOffset||0);
    if(bv.byteStride && bv.byteStride!==comp.BYTES_PER_ELEMENT*ncomp){
      const out=new comp(a.count*ncomp), src=new DataView(bin);
      const get={5126:"getFloat32",5125:"getUint32",5123:"getUint16"}[a.componentType];
      for(let i=0;i<a.count;i++) for(let k=0;k<ncomp;k++)
        out[i*ncomp+k]=src[get](off+i*bv.byteStride+k*comp.BYTES_PER_ELEMENT,true);
      return out;
    }
    return new comp(bin, off, a.count*ncomp);
  }

  function buildRoom(g, bin){
    const byMat = new Map();
    const nodes = g.nodes||[];
    const walk = (ni, parent) => {
      const n=nodes[ni]; if(!n) return;
      // Logo solid referensi Blender tidak dirender: logo web partikel saja.
      // PedestalLogo/RingPedestal/TiangLogo tetap tampil.
      if(n.name==="Logo3D_t" || n.name==="Logo3D_D") return;
      const local = n.matrix ? n.matrix : M.trs(n.translation||[0,0,0], n.rotation||[0,0,0,1], n.scale||[1,1,1]);
      const world = parent ? M.mul(parent, local) : local;
      if(n.mesh!==undefined){
        for(const prim of g.meshes[n.mesh].primitives){
          const mat = g.materials && prim.material!==undefined ? g.materials[prim.material] : null;
          const pbr = mat && mat.pbrMetallicRoughness || {};
          const base = pbr.baseColorFactor || [0.5,0.5,0.5,1];
          if(base[3] < 0.05) continue; // volumetrik palsu: lewati, hindari artefak transparan
          const emis = mat && mat.emissiveFactor ? mat.emissiveFactor.slice() : [0,0,0];
          const es = mat && mat.extensions && mat.extensions.KHR_materials_emissive_strength;
          if(es && es.emissiveStrength) for(let i=0;i<3;i++) emis[i]*=Math.min(es.emissiveStrength,2.2);
          const key = prim.material===undefined ? -1 : prim.material;
          if(!byMat.has(key)) byMat.set(key,{pos:[],nor:[],idx:[],base:base.slice(0,3),emis});
          const B=byMat.get(key), base0=B.pos.length/3;
          const P=accessorData(g,bin,prim.attributes.POSITION);
          const N=prim.attributes.NORMAL!==undefined ? accessorData(g,bin,prim.attributes.NORMAL) : null;
          const m=world;
          for(let i=0;i<P.length;i+=3){
            const x=P[i],y=P[i+1],z=P[i+2];
            B.pos.push(m[0]*x+m[4]*y+m[8]*z+m[12], m[1]*x+m[5]*y+m[9]*z+m[13], m[2]*x+m[6]*y+m[10]*z+m[14]);
            if(N){ const nx=N[i],ny=N[i+1],nz=N[i+2];
              let ox=m[0]*nx+m[4]*ny+m[8]*nz, oy=m[1]*nx+m[5]*ny+m[9]*nz, oz=m[2]*nx+m[6]*ny+m[10]*nz;
              const l=Math.hypot(ox,oy,oz)||1; B.nor.push(ox/l,oy/l,oz/l);
            } else B.nor.push(0,1,0);
          }
          if(prim.indices!==undefined){ const I=accessorData(g,bin,prim.indices);
            for(let i=0;i<I.length;i++) B.idx.push(base0+I[i]);
          } else for(let i=0;i<P.length/3;i++) B.idx.push(base0+i);
        }
      }
      (n.children||[]).forEach(c=>walk(c,world));
    };
    (g.scenes[g.scene||0].nodes||[]).forEach(ni=>walk(ni,null));
    batches=[...byMat.values()].map(B=>{
      const mk=(arr,target)=>{ const b=gl.createBuffer(); gl.bindBuffer(target,b);
        gl.bufferData(target,arr,gl.STATIC_DRAW); return b; };
      return { posBuf:mk(new Float32Array(B.pos),gl.ARRAY_BUFFER),
               norBuf:mk(new Float32Array(B.nor),gl.ARRAY_BUFFER),
               idxBuf:mk(new Uint32Array(B.idx),gl.ELEMENT_ARRAY_BUFFER),
               count:B.idx.length, base:B.base, emis:B.emis };
    });
  }

  function buildParticles(img){
    const sw=240, sh=Math.round(sw*img.naturalHeight/img.naturalWidth);
    const off=document.createElement("canvas"); off.width=sw; off.height=sh;
    const octx=off.getContext("2d",{willReadFrequently:true});
    octx.drawImage(img,0,0,sw,sh);
    const data=octx.getImageData(0,0,sw,sh).data;
    // crop ke bbox alpha agar glyph tepat di tengah titik diam logo
    let x0=sw,y0=sh,x1=-1,y1=-1;
    for(let y=0;y<sh;y++) for(let x=0;x<sw;x++)
      if(data[(y*sw+x)*4+3]>110){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; }
    if(x1<x0){ x0=0;y0=0;x1=sw-1;y1=sh-1; }
    const bw=x1-x0+1, bh=y1-y0+1;
    const grid = innerWidth<680 ? 3 : 2;
    const layers=[-0.085,-0.0425,0,0.0425,0.085]; // ekstrusi: sisi samping terbaca
    const home=[], col=[];
    const hgt = LOGO.w*bh/bw;
    for(let y=y0;y<=y1;y+=grid) for(let x=x0;x<=x1;x+=grid){
      const i=(y*sw+x)*4; if(data[i+3]<=110) continue;
      const red=data[i]>data[i+1]*1.18 && data[i]>data[i+2]*1.1;
      const lx=LOGO.x+((x-x0)/bw-.5)*LOGO.w, ly=LOGO.y+(.5-(y-y0)/bh)*hgt;
      for(const lz of layers){ home.push(lx,ly,LOGO.z+lz);
        if(red) col.push(0.95,0.28,0.24); else col.push(0.16,0.85,0.45); }
    }
    const n=home.length/3;
    pt={ n, settled:true, home:new Float32Array(home), pos:new Float32Array(home),
         vel:new Float32Array(n*3), col:new Float32Array(col),
         posBuf:gl.createBuffer(), colBuf:gl.createBuffer() };
    gl.bindBuffer(gl.ARRAY_BUFFER,pt.colBuf);
    gl.bufferData(gl.ARRAY_BUFFER,pt.col,gl.STATIC_DRAW);
  }

  function resize(){
    const r=stage.querySelector(".hero-sticky").getBoundingClientRect();
    const dpr=Math.min(1.5,devicePixelRatio||1);
    const w=Math.max(2,Math.round(r.width*dpr)), h=Math.max(2,Math.round(innerHeight*dpr));
    if(canvas.width!==w||canvas.height!==h){ canvas.width=w; canvas.height=h; }
    gl.viewport(0,0,canvas.width,canvas.height);
  }

  /* pointer: raycast ke bidang logo (z=LOGO.z), dorong partikel 3D */
  let pointer=null, pointerVel=[0,0,0], lastPointer=0;
  const onMove=e=>{
    if(!glReady) return;
    const r=canvas.getBoundingClientRect();
    const nx=((e.clientX-r.left)/r.width)*2-1, ny=-(((e.clientY-r.top)/r.height)*2-1);
    const asp=r.width/r.height, t=Math.tan(0.96/2);
    // basis kamera dari posisi saat ini
    const fwd=[LOGO.x-camPos[0],LOGO.y-camPos[1],LOGO.z-camPos[2]];
    const fl=Math.hypot(...fwd); for(let i=0;i<3;i++) fwd[i]/=fl;
    let right=[-fwd[2],0,fwd[0]]; const rl=Math.hypot(...right)||1; right=right.map(v=>v/rl);
    const up=[right[1]*fwd[2]-right[2]*fwd[1], right[2]*fwd[0]-right[0]*fwd[2], right[0]*fwd[1]-right[1]*fwd[0]];
    const dir=[0,1,2].map(i=>fwd[i]+right[i]*nx*t*asp+up[i]*ny*t);
    if(Math.abs(dir[2])<1e-4) return;
    const s=(LOGO.z-camPos[2])/dir[2]; if(s<0) return;
    const hit=[camPos[0]+dir[0]*s, camPos[1]+dir[1]*s, LOGO.z];
    const now=performance.now();
    if(pointer && now>lastPointer){ const k=1000/Math.max(8,now-lastPointer);
      pointerVel=pointerVel.map((v,i)=>v*.5+(hit[i]-pointer[i])*k*.5); }
    pointer=hit; lastPointer=now; if(pt) pt.settled=false;
  };

  function stepParticles(dt, now){
    if(!pt || reduced) return;
    const idle=lastPointer?now-lastPointer:9999;
    if(pt.settled && !pointer) return; // diam crisp: nol beban CPU per frame
    const ramp=clamp01((idle-250)/450);
    const spring=42+58*ramp, dampF=Math.exp(-dt*(7+11*ramp));
    const settle=idle>800?Math.exp(-dt*9):1;
    const pSpeed=Math.hypot(...pointerVel);
    for(let i=0;i<pt.n;i++){
      const j=i*3;
      if(pointer && idle<90 && pSpeed>0.35){
        const dx=pt.pos[j]-pointer[0], dy=pt.pos[j+1]-pointer[1], dz=pt.pos[j+2]-pointer[2];
        const dist=Math.hypot(dx,dy,dz), R=0.62;
        if(dist<R && dist>1e-4){
          const fall=1-dist/R, sp=Math.min(1.7,pSpeed/2.4);
          const push=fall*(0.5+sp*1.6);
          pt.vel[j]  += ((dx/dist)*push + (-dy/dist)*fall*sp*0.8 + pointerVel[0]*fall*0.55)*dt;
          pt.vel[j+1]+= ((dy/dist)*push + ( dx/dist)*fall*sp*0.8 + pointerVel[1]*fall*0.55)*dt;
          pt.vel[j+2]+= ((dz/dist)*push*0.7 + pointerVel[2]*fall*0.3)*dt;
        }
      }
      for(let k=0;k<3;k++){
        pt.vel[j+k]+=(-spring*(pt.pos[j+k]-pt.home[j+k]))*dt;
        pt.vel[j+k]*=dampF;
        pt.pos[j+k]+=pt.vel[j+k]*dt;
        if(settle<1) pt.pos[j+k]=pt.home[j+k]+(pt.pos[j+k]-pt.home[j+k])*settle;
      }
      const dx=pt.pos[j]-pt.home[j],dy=pt.pos[j+1]-pt.home[j+1],dz=pt.pos[j+2]-pt.home[j+2];
      const dm=Math.hypot(dx,dy,dz), maxD=0.55;
      if(dm>maxD){ const f=maxD/dm;
        pt.pos[j]=pt.home[j]+dx*f; pt.pos[j+1]=pt.home[j+1]+dy*f; pt.pos[j+2]=pt.home[j+2]+dz*f; }
      if(idle>800 && dm<0.004){ pt.pos[j]=pt.home[j];pt.pos[j+1]=pt.home[j+1];pt.pos[j+2]=pt.home[j+2];
        pt.vel[j]=pt.vel[j+1]=pt.vel[j+2]=0; }
    }
    pointerVel=pointerVel.map(v=>v*Math.exp(-dt*7));
    if(idle>250) pointer=null;
    if(idle>1400){ // snap final persis ke home, lalu berhenti menghitung
      pt.pos.set(pt.home); pt.vel.fill(0); pt.settled=true; }
  }

  function draw(){
    resize();
    const asp=canvas.width/canvas.height;
    const ang=current*Math.PI*2; // 0 depan, .25 samping, .5 belakang, .75 samping, 1 depan
    const rx=3.35, rz=3.55;
    camPos[0]=LOGO.x+Math.sin(ang)*rx;
    camPos[2]=LOGO.z+Math.cos(ang)*rz;
    camPos[1]=2.12+Math.sin(ang*2)*0.14;
    const mvp=M.mul(M.persp(0.96,asp,0.08,40), M.look(camPos,[LOGO.x,LOGO.y-0.06,LOGO.z],[0,1,0]));
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    gl.clearColor(0.008,0.045,0.028,1); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.useProgram(roomProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(roomProg,"uMVP"),false,mvp);
    gl.uniform3fv(gl.getUniformLocation(roomProg,"uCam"),camPos);
    const aPos=gl.getAttribLocation(roomProg,"aPos"), aNor=gl.getAttribLocation(roomProg,"aNor");
    gl.enableVertexAttribArray(aPos); gl.enableVertexAttribArray(aNor);
    const uBase=gl.getUniformLocation(roomProg,"uBase"), uEmis=gl.getUniformLocation(roomProg,"uEmis");
    for(const B of batches){
      gl.bindBuffer(gl.ARRAY_BUFFER,B.posBuf); gl.vertexAttribPointer(aPos,3,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,B.norBuf); gl.vertexAttribPointer(aNor,3,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,B.idxBuf);
      gl.uniform3fv(uBase,B.base); gl.uniform3fv(uEmis,B.emis);
      gl.drawElements(gl.TRIANGLES,B.count,gl.UNSIGNED_INT,0);
    }
    gl.disableVertexAttribArray(aNor);
    if(pt){
      gl.useProgram(ptProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(ptProg,"uMVP"),false,mvp);
      gl.uniform1f(gl.getUniformLocation(ptProg,"uSize"),0.014);
      gl.uniform1f(gl.getUniformLocation(ptProg,"uH"),canvas.height);
      const pPos=gl.getAttribLocation(ptProg,"aPos"), pCol=gl.getAttribLocation(ptProg,"aCol");
      gl.enableVertexAttribArray(pPos); gl.enableVertexAttribArray(pCol);
      gl.bindBuffer(gl.ARRAY_BUFFER,pt.posBuf);
      gl.bufferData(gl.ARRAY_BUFFER,pt.pos,gl.DYNAMIC_DRAW);
      gl.vertexAttribPointer(pPos,3,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,pt.colBuf);
      gl.vertexAttribPointer(pCol,3,gl.FLOAT,false,0,0);
      gl.drawArrays(gl.POINTS,0,pt.n);
      gl.disableVertexAttribArray(pPos); gl.disableVertexAttribArray(pCol);
    }
  }

  function applyStage(p){
    roomProgressValue=p;
    stage.style.setProperty("--room-progress",p.toFixed(4));
    stage.classList.toggle("room-entered",p>.3);
    stage.classList.toggle("room-deep",p>.72);
  }
  function readTarget(){
    const rect=stage.getBoundingClientRect();
    const travel=Math.max(1,rect.height-innerHeight);
    target=clamp01(-rect.top/travel);
  }
  function tick(now){
    raf=null;
    if(destroyed||!visible||document.hidden||!glReady) return;
    const dt=Math.min(.05,Math.max(.001,(now-last)/1000)); last=now;
    readTarget();
    // damping frame-rate independent; scroll pelan/cepat mengubah
    // kecepatan sudut, berhenti menahan sudut, scroll naik membalik.
    const k=1-Math.exp(-dt*4.2);
    let step=(target-current)*k;
    const maxStep=.16*dt; // maks ~58 derajat/detik: tidak pusing, tidak lompat
    step=Math.max(-maxStep,Math.min(maxStep,step));
    current+=step;
    if(Math.abs(target-current)<.0002) current=target;
    applyStage(current);
    stepParticles(dt,now);
    draw();
    if(current!==target || pointer) raf=requestAnimationFrame(tick);
    else raf=requestAnimationFrame(tick); // partikel pulang tetap perlu frame
  }
  function requestTick(){
    if(destroyed||raf||!visible||document.hidden||!glReady) return;
    last=performance.now(); raf=requestAnimationFrame(tick);
  }

  function fallback(){
    if(destroyed||fallbackDone) return; fallbackDone=true;
    stage.classList.remove("gl-ready");
    initHeroParticles(); initRoomScroll();
  }

  /* Format kustom DPR1 (model/kompres_ruang.py): merge per material,
     posisi kuantisasi 15-bit, normal 7-bit, delta+varint zigzag,
     tiga stream terpisah, gzip. 3,84 MB GLB -> ~260 KB.
     Browser tanpa DecompressionStream jatuh ke GLB asli. */
  function buildRoomPacked(buf){
    const dv=new DataView(buf);
    if(dv.getUint32(0,true)!==0x31525044) throw new Error("bukan DPR1");
    const hlen=dv.getUint32(4,true);
    const h=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,8,hlen)));
    const bytes=new Uint8Array(buf);
    const s0=8+hlen, s1=s0+h.streams[0], s2=s1+h.streams[1], s3=s2+h.streams[2];
    if(s3!==buf.byteLength) throw new Error("DPR1 panjang stream salah");
    let pc=s0, ic=s2;
    const readVar=cur=>{ let r=0, m=1, b;
      do{ b=bytes[cur.p++]; r+=(b&127)*m; m*=128; }while(b&128);
      return (r%2)?-(r+1)/2:r/2; };
    const pCur={p:pc}, iCur={p:ic};
    let nc=s1;
    const norBytes=new Int8Array(buf);
    batches=h.mats.map(mt=>{
      const pos=new Float32Array(mt.v*3), nor=new Float32Array(mt.v*3);
      const prev=[0,0,0];
      for(let i=0;i<mt.v;i++){
        for(let k=0;k<3;k++){ prev[k]+=readVar(pCur);
          pos[i*3+k]=h.mn[k]+prev[k]/h.posMax*h.span[k]; }
        for(let k=0;k<3;k++) nor[i*3+k]=norBytes[nc++]*h.norStep/127;
      }
      const idx=new Uint32Array(mt.i); let prevI=0;
      for(let i=0;i<mt.i;i++){ prevI+=readVar(iCur);
        if(prevI<0||prevI>=mt.v) throw new Error("DPR1 indeks di luar rentang");
        idx[i]=prevI; }
      const mk=(arr,target)=>{ const b=gl.createBuffer(); gl.bindBuffer(target,b);
        gl.bufferData(target,arr,gl.STATIC_DRAW); return b; };
      return { posBuf:mk(pos,gl.ARRAY_BUFFER), norBuf:mk(nor,gl.ARRAY_BUFFER),
               idxBuf:mk(idx,gl.ELEMENT_ARRAY_BUFFER),
               count:mt.i, base:mt.b, emis:mt.e };
    });
    if(pCur.p!==s1||nc!==s2||iCur.p!==s3) throw new Error("DPR1 stream tidak habis tepat");
  }

  async function fetchProgress(url){
    const res=await fetch(url);
    if(!res.ok) throw new Error(url+" "+res.status);
    const total=+res.headers.get("content-length")||0;
    if(!(res.body && res.body.getReader)) return res.arrayBuffer();
    const reader=res.body.getReader(); const chunks=[]; let got=0;
    for(;;){ const {done,value}=await reader.read(); if(done) break;
      chunks.push(value); got+=value.length;
      const pct=total?Math.min(96,got/total*96):Math.min(96,got/40000);
      loadState.done=Math.max(loadState.done,pct); }
    const buf=new Uint8Array(got); let o=0;
    for(const c of chunks){ buf.set(c,o); o+=c.length; }
    return buf.buffer;
  }

  async function loadPacked(){
    const gz=await fetchProgress("assets/ruang3d/ruang-dpt.bin.gz");
    const stream=new Blob([gz]).stream()
      .pipeThrough(new DecompressionStream("gzip"));
    buildRoomPacked(await new Response(stream).arrayBuffer());
  }

  async function loadGLB(){
    const buf=await fetchProgress("assets/ruang3d/ruang-dpt.glb");
    const dv=new DataView(buf);
    if(dv.getUint32(0,true)!==0x46546C67) throw new Error("bukan GLB");
    const jlen=dv.getUint32(12,true);
    const g=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,jlen)));
    let bin=null, off=20+jlen;
    while(off<buf.byteLength){ const len=dv.getUint32(off,true), type=dv.getUint32(off+4,true);
      if(type===0x004E4942) bin=buf.slice(off+8,off+8+len);
      off+=8+len; }
    if(!bin) throw new Error("GLB tanpa BIN");
    buildRoom(g,bin);
  }

  async function load(){
    let packed=false;
    if(typeof DecompressionStream!=="undefined" &&
       typeof Blob!=="undefined" && Blob.prototype.stream){
      try{ await loadPacked(); packed=true; }
      catch(e){ packed=false; } // jatuh ke GLB asli di bawah
    }
    if(!packed) await loadGLB();
    const img=new Image();
    await new Promise((ok,no)=>{ img.onload=ok; img.onerror=no; img.src="logo-dpt.webp"; });
    buildParticles(img);
    loadState.done=100;
  }

  load().then(()=>{
    if(destroyed) return;
    glReady=true;
    stage.classList.add("gl-ready");
    readTarget(); current=reduced?0:target; applyStage(current);
    draw();
    if(reduced) return; // statis: satu frame depan, tanpa orbit scroll
    const io=new IntersectionObserver(en=>{ visible=en[0].isIntersecting; requestTick(); },{threshold:0});
    io.observe(stage);
    addEventListener("scroll",requestTick,{passive:true});
    addEventListener("resize",requestTick);
    addEventListener("pointermove",onMove,{passive:true});
    document.addEventListener("visibilitychange",requestTick);
    roomGLCleanup=()=>{
      destroyed=true; io.disconnect();
      if(raf) cancelAnimationFrame(raf);
      removeEventListener("scroll",requestTick);
      removeEventListener("resize",requestTick);
      removeEventListener("pointermove",onMove);
      document.removeEventListener("visibilitychange",requestTick);
      roomProgressValue=0;
    };
    requestTick();
  }).catch(()=>{ loadState.done=100; fallback(); });

  canvas.addEventListener("webglcontextlost",e=>{ e.preventDefault(); glReady=false; fallback(); });
  roomGLCleanup=()=>{ destroyed=true; if(raf) cancelAnimationFrame(raf); roomProgressValue=0; };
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
    // Bar mengikuti kesiapan ruangan WebGL (unduh GLB) yang sebenarnya:
    // Masuk baru muncul sesudah model siap, kecuali lewat 8 detik
    // (fallback frame lama tetap aman bila model belum/gagal dimuat).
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
