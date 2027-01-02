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
  id:{navHome:"Beranda",navExplore:"Jelajahi",navProductsShort:"Produk",navFaq:"FAQ",navInterest:"Minat",navInfo:"Info & Legal",navAbout:"Tentang Kami",navAboutShort:"Tentang",navServices:"Layanan",navProducts:"Produk Jasa",navBlog:"Blog",navCareer:"Karier",navContact:"Kontak",navCta:"Hubungi Kami",
    footerTag:"Mitra transformasi digital untuk fundraising, marketing, dan solusi IT yang amanah, terukur, dan berdampak.",footerServices:"Layanan",footerCompany:"Perusahaan",footerContact:"Kontak",footerHours:"Senin–Jumat, 09.00–17.00 WIB",legalTerms:"Syarat & Ketentuan",legalPrivacy:"Kebijakan Privasi",
    chatSub:"Jawaban cepat seputar layanan kami",chatSend:"Kirim",},
  en:{navHome:"Home",navExplore:"Explore",navProductsShort:"Products",navFaq:"FAQ",navInterest:"Interest",navInfo:"Info & Legal",navAbout:"About Us",navAboutShort:"About",navServices:"Services",navProducts:"Service Products",navBlog:"Blog",navCareer:"Careers",navContact:"Contact",navCta:"Contact Us",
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
try { const _c=JSON.parse(localStorage.getItem("dpt-cart")||"{}"); cart=(_c&&_c.v===2&&_c.items)?_c.items:{}; } catch(e){ cart = {}; }
function saveCart(){ localStorage.setItem("dpt-cart", JSON.stringify({v:2,items:cart})); renderCartCount(); }
function cartCount(){ return Object.values(cart).reduce((a,b)=>a+b,0); }
function renderCartCount(){
  const c = $("#cartCount"); if(!c) return;
  const n = cartCount();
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
function viewHomeInfo(){
  return `
  <section class="page-hero"><p class="eyebrow">Jelajahi</p><h1>Satu mitra untuk fundraising, marketing, dan IT</h1></section>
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


function viewInfo(){
  return `<section class="page-hero"><p class="eyebrow">Info &amp; Legal</p>
    <h1>PT. Digital Power Talent</h1>
    <p class="lead">Mitra transformasi digital untuk fundraising, marketing, dan solusi IT yang amanah, terukur, dan berdampak.</p></section>
    <section class="section section-tight"><div class="prose">
      <h2>Kontak</h2>
      <p><a href="mailto:admin@digitalpowertalent.com">admin@digitalpowertalent.com</a><br>
      <a href="${WA}" target="_blank" rel="noopener">0853-8507-7350</a><br>
      Office Way Kopi, Greenwood Residence, Jl. Raya Kalisuren, Kalisuren, Kec. Tajur Halang, Kabupaten Bogor, Jawa Barat 16320<br>
      Senin–Jumat, 09.00–17.00 WIB</p>
      <p><a href="https://www.instagram.com/digitalpowertalent/" target="_blank" rel="noopener">Instagram @digitalpowertalent</a> ·
      <a href="https://app.digitalpowertalent.com/job-vacancies" target="_blank" rel="noopener">Karier</a></p>
      <h2>Legal</h2>
      <p><a href="#/syarat-ketentuan">Syarat &amp; Ketentuan</a><br>
      <a href="#/disclaimer">Disclaimer</a><br>
      <a href="#/privasi">Kebijakan Privasi</a></p>
      <p>© ${new Date().getFullYear()} PT. Digital Power Talent.</p>
    </div></section>`;
}

/* ================= router ================= */
const ROUTES = [
  {re:/^\/?$/, nav:"home", title:"PT. Digital Power Talent — Digital Fundraising, Marketing & IT Solutions", view:null},
  {re:/^\/jelajahi$/, nav:"jelajahi", title:"Jelajahi — PT. Digital Power Talent", view:viewHomeInfo},
  {re:/^\/info$/, nav:"info", title:"Info & Legal — PT. Digital Power Talent", view:viewInfo},
  {re:/^\/tentang$/, nav:"tentang", title:"Tentang Kami — PT. Digital Power Talent", view:viewTentang},
  {re:/^\/layanan$/, nav:"layanan", title:"Layanan — PT. Digital Power Talent", view:viewLayanan},
  {re:/^\/produk-jasa$/, nav:"produk", title:"Produk Jasa — PT. Digital Power Talent", view:viewProduk},
  {re:/^\/produk-jasa\/([\w-]+)$/, nav:"produk", title:"Detail Layanan — PT. Digital Power Talent", view:m=>viewProdukDetail(m[1])},
  {re:/^\/daftar-minat$/, nav:"minat", title:"Daftar Minat — PT. Digital Power Talent", view:viewCart},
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
  document.body.classList.toggle("route-home", path === "/");
  const panel = $("#panel"), body = $("#panelBody");
  if(matched && matched.view){
    document.title = matched.title;
    body.innerHTML = matched.view(m);
    panel.classList.add("open"); panel.setAttribute("aria-hidden","false");
    body.scrollTop = 0;
  } else if(matched){
    document.title = matched.title;
    panel.classList.remove("open"); panel.setAttribute("aria-hidden","true");
  } else {
    document.title = "Halaman Tidak Ditemukan — PT. Digital Power Talent";
    body.innerHTML = viewNotFound();
    panel.classList.add("open"); panel.setAttribute("aria-hidden","false");
    body.scrollTop = 0;
  }
  const panelOpen = panel.classList.contains("open");
  document.body.classList.toggle("panel-open", panelOpen);
  if("inert" in panel) panel.inert = !panelOpen;
  body.classList.remove("view-enter"); void body.offsetWidth; body.classList.add("view-enter");
  $$("[data-nav]").forEach(a=>a.classList.toggle("active", !!matched && a.dataset.nav===matched.nav));
  const activeNav=$("#mainNav a.active");
  if(activeNav && $("#mainNav").scrollWidth>$("#mainNav").clientWidth) activeNav.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"});
  closeMenu();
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
/* HP portrait/landscape pendek: beban render diturunkan tanpa
   mengubah desktop. Rotasi HP tetap terdeteksi dari sisi pendek. */
/* Smoothness: damping eksponensial frame-rate independent +
   soft cap tanh (tidak ada potongan mendadak di batas). */
const dampF=(cur,tgt,lambda,dt)=>cur+(tgt-cur)*(1-Math.exp(-lambda*dt));
const softCap=(v,cap)=>cap*Math.tanh(v/cap);
const phoneLike = () => Math.min(innerWidth, innerHeight) <= 540 &&
  (innerWidth <= 1100 || matchMedia("(pointer: coarse)").matches);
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
}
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
  document.body.classList.toggle("chat-open", open);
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

/* ============ glyph partikel logo tD fallback 2D ============
   Logo diam di titiknya; debu berloncatan mandiri di sekitar home
   position-nya. Interaksi acak se-intense Primovia: butiran
   mengikuti kursor, adukan melingkar membentuk massa padat
   berputar, tarikan bebas mengikuti bentuk gerakan, lalu
   mengalir pulang membentuk tD. Di luar logo tidak ada efek. */
let heroParticleCleanup = null;
let roomProgressValue = 0;
function initHeroParticles(){
  if(heroParticleCleanup){ heroParticleCleanup(); heroParticleCleanup = null; }
  const canvas = document.querySelector(".hero-particle-logo");
  if(!canvas) return;
  const wrap = canvas.parentElement, fallback = wrap.querySelector(".particle-fallback");
  const ctx = canvas.getContext("2d");
  let points = [], raf = null, visible = true, destroyed = false, last = performance.now();
  let W=0, H=0, logoGeom=null, lastDraw=0;
  let lastPtr=null;
  const SPRING_K=4.0, SPRING_C=3.9; // ikatan home longgar kunang-kunang: tarikan pulang lembut, bukan pegas/lem
  const stir={x:0,y:0,vx:0,vy:0,angVel:0,lastMove:0,dragging:false,
              intensity:0,active:false,sx:0,sy:0,svx:0,svy:0,env:0,dragK:1,init:false,
              cutEnv:0,cdx:1,cdy:0,cometEnv:0};
  function build(img){
    const sw=220, sh=Math.round(sw*img.naturalHeight/img.naturalWidth);
    const off=document.createElement("canvas"); off.width=sw; off.height=sh;
    const octx=off.getContext("2d",{willReadFrequently:true});
    octx.drawImage(img,0,0,sw,sh);
    let data; try{ data=octx.getImageData(0,0,sw,sh).data; }catch{ return false; }
    // Sampel GRID LURUS teratur (bukan langkah row-major: itu membuat
    // pita diagonal/moire sehingga logo tampak bergelombang/miring).
    // Home position persis piksel logo, ukuran titik seragam, tanpa acak.
    const grid = phoneLike() ? 3 : 2;
    points=[];
    const hash=(a,b)=>{ const v=Math.sin(a*127.1+b*311.7)*43758.5453;
      return v-Math.floor(v); };
    for(let y=0;y<sh;y+=grid) for(let x=0;x<sw;x+=grid){
      const i=(y*sw+x)*4, a=data[i+3];
      if(a<=165) continue;
      // Warna dipaksa terpisah tegas: hanya hijau t atau merah D.
      // Piksel tepi anti-alias yang ambigu dibuang, tidak jadi cokelat.
      const green=data[i+1]>data[i]+18, red=data[i]>data[i+1]+45;
      if(green===red) continue;
      const h1=hash(x,y), h2=hash(y,x+17), h3=hash(x+41,y+13);
      // Tepi glyph lebih bebas, inti stabil:
      // titik tepi = tetangga kosong/beda warna.
      if(!samples) for(const [dx,dy] of [[grid,0],[-grid,0],[0,grid],[0,-grid]]){
        const nx=x+dx, ny=y+dy;
        if(nx<0||ny<0||nx>=sw||ny>=sh){ edge=true; break; }
        const ni=(ny*sw+nx)*4;
        if(data[ni+3]<=165 || (data[ni+1]>data[ni]+18)!==green){ edge=true; break; }
      }
      const freedom=edge?1.0:0.38;
      // ±75% butiran berhak berloncatan/embara bergantian (tier
      // kuat/sedang/ringan); inti diredam agar tD tetap terbaca.
      const hopTier=h3>0.92?0.085+0.080*h1
        :h3>0.70?0.048+0.042*h1
        :h3>0.25?0.024+0.032*h1:0.010+0.014*h1;
      points.push({hx:x/sw-.5+(h1-.5)*0.004,hy:y/sh-.5+(h2-.5)*0.004,red,
        size:(grid===2?0.62:0.55)*(0.7+0.65*h1)*(edge?1.35:1),
        alpha:0.55+0.42*h2,bright:0.78+0.34*h1,
        p1:h1*6.283,p2:h2*6.283,freq:0.38+0.72*h2,
        amp:(0.026+0.040*h1)*(0.55+0.45*freedom),
        wanderAmp:hopTier*(0.60+0.40*freedom),
        wanderFreq:0.13+0.20*h2,
        dir:h2*Math.PI*2,free:freedom,dx:0,dy:0,vx:0,vy:0});
    }
    return points.length>=80;
  }
  function resize(){
    const rect=wrap.getBoundingClientRect(),
      dpr=Math.min(phoneLike()?1.25:1.5,devicePixelRatio||1);
    W=Math.max(220,rect.width); H=Math.max(180,rect.height);
    canvas.width=Math.round(W*dpr); canvas.height=Math.round(H*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    if(reduced) draw(performance.now());
  }
  function draw(now){
    if(!points.length) return;
    // Fit satu layar: lebar logo dibatasi fraksi layar menurut rasio
    // viewport (HP jauh lebih ramping), tinggi mengikuti rasio asli tD.
    // Pusat diturunkan agar kaki logo tetap dekat tanjung, dengan ruang
    // napas dari header/sambutan di atas dan dock di bawah.
    const asp=W/H;
    // Golden ratio logo melayang: desktop lebar 23,6% layar
    // (38,2/phi) dan tinggi maks 38,2%; HP portrait lebar 38,2%
    // agar jauh lebih kecil dari sebelumnya dan tidak overflow.
    // Transisi tablet dibuat halus, landscape dibatasi tingginya.
    const widthFrac=asp<0.75 ? 0.382
      : asp<1.33 ? 0.382-(asp-0.75)*(0.146/0.58)
      : Math.min(0.236,0.382/asp);
    // Ramping, tidak gepeng: x disempitkan 0,84 dan y ditinggikan
    // 1,10. Skala dikompensasi agar lebar tampil tepat widthFrac.
    const tS=now/1000;
    // Float/napas tidak sinkron kaku: dua sinus beda tempo, glyph
    // memampat-mengembang lunak (squash x/y berlawanan fase) dan
    // bergeser/berputar sangat tipis seperti massa bean bag empuk.
    const floatPhase=reduced?0:(Math.sin(tS*0.85+1.3)+0.45*Math.sin(tS*0.37+0.4))/1.45;
    const squash=reduced?0:0.003*Math.sin(tS*0.62+0.8)+0.0015*Math.sin(tS*1.13+2.4);
    const scale=Math.min(W*widthFrac/0.84,H*0.382/0.858),
      ox=W*0.618+(reduced?0:Math.sin(tS*0.29+1.1)*W*0.0035),
      oy=H*0.382+floatPhase*H*0.012;
    const tilt=reduced?0:0.004*Math.sin(tS*0.44+0.6)+0.002*Math.sin(tS*0.91+2.0);
    const logoX=v=>ox+v*scale*0.84*(1+squash);
    const logoY=v=>oy+v*scale*0.858*(1-squash*0.8);
    logoGeom={ox,oy,rx:scale*0.42,ry:scale*0.429};
    const dtDraw=lastDraw?Math.min(.05,Math.max(.001,(now-lastDraw)/1000)):1/60;
    lastDraw=now;
    // Medan aduk kontinu se-intense Primovia (ruang piksel):
    // follow kecepatan kursor + pull ke kursor + vortex adukan
    // mengelilingi kursor dan pusat logo (bola padat berputar).
    stir.intensity=0;
    if((stir.active||stir.env>=0.004)&&!reduced){
      stir.sx=dampF(stir.sx,stir.x,11,dtDraw); stir.sy=dampF(stir.sy,stir.y,11,dtDraw);
      stir.svx=dampF(stir.svx,stir.vx,6.5,dtDraw); stir.svy=dampF(stir.svy,stir.vy,6.5,dtDraw);
      stir.dragK=dampF(stir.dragK,stir.dragging?0.6:1,6,dtDraw);
      const idle=now-stir.lastMove>45;
      if(idle){
        const decay=Math.exp(-dtDraw*2.6);
        stir.vx*=decay; stir.vy*=decay; stir.angVel*=decay;
      }
      {
        const speed=Math.hypot(stir.svx,stir.svy);
        const speedNorm=Math.tanh(Math.max(0,speed-40)/650);
        const stirNormS=Math.tanh(stir.angVel/5);
        const stirNorm=Math.abs(stirNormS);
        const envTarget=0; // logo tidak mengikuti/mengaduk kursor atas permintaan Arief
        stir.env=dampF(stir.env,envTarget,envTarget>stir.env?5:2.4,dtDraw);
        if(stir.env<0.004) stir.active=false;
        const dragK=stir.dragK;
        const intensity=stir.env*dragK;
        // Irisan: sapuan cepat membelah massa sepanjang jalur;
        // arah iris dihaluskan, envelope naik cepat turun mengalir.
        const cutTarget=idle?0:Math.tanh(Math.max(0,speed-320)/650);
        stir.cutEnv=dampF(stir.cutEnv,cutTarget,cutTarget>stir.cutEnv?10:2.8,dtDraw);
        if(speed>120){ stir.cdx=dampF(stir.cdx,stir.svx/speed,10,dtDraw);
          stir.cdy=dampF(stir.cdy,stir.svy/speed,10,dtDraw);
          const cm=Math.hypot(stir.cdx,stir.cdy)||1;
          stir.cdx/=cm; stir.cdy/=cm; }
        if(intensity>=0.004){
          stir.intensity=intensity;
          const wpx=scale*0.84, R=0.58*wpx, R2=R*R, Rc=0.75*wpx;
          const cutK=stir.cutEnv*dragK, cnx=-stir.cdy, cny=stir.cdx;
          const followK=4.6*stir.env*dragK;
          const pullK=1.5*wpx*(0.35+0.65*stir.env)*dragK*stir.env;
          const vortexK=4.2*wpx*stirNormS*dragK*stir.env;
          const cVortexK=2.2*wpx*stirNormS*dragK*stir.env;
          const cPullK=1.6*wpx*stirNorm*dragK*stir.env;
          for(const q of points){
            const vary=0.35+0.85*q.free;
            let ax=0, ay=0;
            const px=logoX(q.hx)+q.dx, py=logoY(q.hy)+q.dy;
            const rx=px-stir.sx, ry=py-stir.sy, d2=rx*rx+ry*ry;
            if(d2<R2){
              const f0=1-d2/R2, fall=f0*f0;
              const d=Math.sqrt(d2)||1e-6, inv=1/d;
              const fk=followK*fall*vary;
              ax+=(stir.svx*0.92-q.vx)*fk;
              ay+=(stir.svy*0.92-q.vy)*fk;
              const pull=pullK*fall*vary*(d/(d+0.18*wpx))*inv;
              ax-=rx*pull; ay-=ry*pull;
              const burst=9.5*wpx*intensity*fall*vary*inv;
              ax+=rx*burst; ay+=ry*burst;
              ax+=stir.svx*0.004*intensity*fall*vary*wpx;
              ay+=stir.svy*0.004*intensity*fall*vary*wpx;
              // tangensial layar (y ke bawah): searah jarum jam +
              const vk=vortexK*fall*vary*inv;
              ax+=-ry*vk; ay+=rx*vk;
            }
            if(cutK>0.004){
              // Terpotong: jarak bertanda ke garis iris sepanjang
              // jalur sapuan; dua sisi didorong berlawanan membuka
              // celah bersih + bergeser berlawanan sepanjang iris
              // (shear), potongan tetap terseret follow di atas.
              const sd=rx*cnx+ry*cny, along=rx*stir.cdx+ry*stir.cdy;
              const band=Math.exp(-((sd/(0.26*wpx))**2));
              const af=Math.max(0,1-(along/(0.8*wpx))**2);
              const cf=cutK*band*af*af*vary;
              if(cf>0.002){
                const sgn=Math.tanh(sd/(0.03*wpx));
                const vn=q.vx*cnx+q.vy*cny;
                const rate=6.5*cf;
                ax+=(cnx*sgn*0.85*wpx-vn*cnx)*rate;
                ay+=(cny*sgn*0.85*wpx-vn*cny)*rate;
                const vt=q.vx*stir.cdx+q.vy*stir.cdy;
                const shear=Math.tanh(sd/(0.10*wpx))*0.35*wpx;
                ax+=(stir.cdx*shear-vt*stir.cdx)*rate*0.7;
                ay+=(stir.cdy*shear-vt*stir.cdy)*rate*0.7;
              }
            }
            if(stirNorm>0.004){
              const cx=px-ox, cy=py-oy;
              const dc=Math.hypot(cx,cy)||1e-6;
              if(dc<Rc){
                const f0=1-(dc/Rc)*(dc/Rc), fallc=f0*f0, invc=1/dc;
                const vk=cVortexK*fallc*vary*invc;
                ax+=-cy*vk; ay+=cx*vk;
                const inw=cPullK*fallc*vary*(dc/(dc+0.15*wpx))*invc;
                ax-=cx*inw; ay-=cy*inw;
                // Adukan memecah massa jadi gumpalan kuadran
                // terpisah: tiap kuadran home didorong keluar
                // searah diagonalnya, celah silang terbuka.
                const qx=Math.tanh(q.hx/0.05), qy=Math.tanh(q.hy/0.05);
                const qm=Math.hypot(qx,qy)||1;
                const crate=3.5*stirNorm*dragK*fallc*vary;
                ax+=(qx/qm*0.38*wpx*stirNorm-q.vx)*crate*0.35;
                ay+=(qy/qm*0.38*wpx*stirNorm-q.vy)*crate*0.35;
              }
            }
            if(ax||ay){
              const am=Math.hypot(ax,ay), amax=14*wpx;
              if(am>0){ const k=softCap(am,amax)/am; ax*=k; ay*=k; }
              q.vx+=ax*dtDraw; q.vy+=ay*dtDraw;
              const vm=Math.hypot(q.vx,q.vy), vmax=2.6*wpx;
              if(vm>0){ const k=softCap(vm,vmax)/vm; q.vx*=k; q.vy*=k; }
            }
          }
        }
      }
    }
    // Gerak organik per titik: drift melengkung multi-frekuensi
    // (noise-like), gerbang lambat memberi jeda diam, sebagian
    // mengembara jauh lalu pulang, plus medan deformasi lunak
    // menjalar glyph (fase bergantung posisi = lag elastis).
    const driftOf=p=>{
      if(reduced) return [0,0];
      const f=p.freq, gate=0.45+0.55*Math.pow(0.5+0.5*Math.sin(tS*f*0.53+p.p1),2);
      const amp=p.amp*scale*gate;
      let dx=amp*(0.62*Math.sin(tS*f+p.p1)+0.38*Math.sin(tS*f*2.31+p.p2*1.3));
      let dy=amp*(0.55*Math.sin(tS*f*1.37+p.p2)+0.45*Math.sin(tS*f*0.71+p.p1*2.1))
             -amp*0.55*Math.pow(Math.max(0,Math.sin(tS*f*0.83+p.p2)),3);
      const rollA=tS*f*1.9+p.p2*2.7;
      dx+=Math.cos(rollA)*amp*0.45; dy+=Math.sin(rollA)*amp*0.36;
      if(p.wanderAmp){
        // selubung lebih lebar: lebih banyak butiran aktif bergantian
        const w=Math.pow(Math.max(0,Math.sin(tS*p.wanderFreq*6.283+p.p1)),2.5);
        const a=p.dir+tS*(0.04+0.10*((p.p2*0.37)%1))+0.9*Math.sin(tS*0.11+p.p2);
        dx+=Math.cos(a)*p.wanderAmp*scale*w;
        dy+=Math.sin(a)*p.wanderAmp*scale*w*0.8
           -Math.sin(w*Math.PI)*p.wanderAmp*scale*0.55;
      }
      // geseran granular menjalar: kelompok butiran bergeser seirama
      const wave=Math.sin(p.hx*9.0+p.hy*11.0-tS*0.9);
      dx+=wave*scale*0.0025; dy+=Math.cos(p.hx*7.6-p.hy*9.6-tS*0.78)*scale*0.002;
      const slump=Math.pow(Math.max(0,Math.sin(p.hx*3.2-tS*0.23+Math.sin(p.hy*3.8))),6);
      dx+=slump*scale*0.003; dy+=slump*scale*0.002;
      return [dx,dy];
    };
    ctx.clearRect(0,0,W,H);
    // Bayangan elips lembut di bawah kaki: saat logo naik bayangan
    // mengecil dan memudar, saat turun membesar dan menguat.
    const shadowPulse=0.5+0.5*floatPhase;
    ctx.save();
    ctx.globalAlpha=0.30-0.11*shadowPulse;
    ctx.fillStyle="rgb(0,12,8)";
    ctx.beginPath();
    ctx.ellipse(ox+scale*0.035,oy+scale*0.62,
      scale*(0.39-0.045*shadowPulse),scale*(0.075-0.012*shadowPulse),
      0,0,Math.PI*2);
    ctx.filter="blur(10px)";
    ctx.fill();
    ctx.restore();
    // Titik debu kecil dua warna murni; tiap titik berloncatan sendiri
    // dengan fase/frekuensi/amplitudo beda, lalu mendarat di home-nya.
    for(const p of points){
      const hop=driftOf(p);
      const rx=p.hx*Math.cos(tilt)-p.hy*Math.sin(tilt)*0.84,
            ry=p.hx*Math.sin(tilt)/0.84+p.hy*Math.cos(tilt);
      const glow=reduced?0.5:Math.pow(0.5+0.5*Math.sin(tS*(0.55+((p.p1*0.37)%1)*1.05)+p.p1*2.7),2);
      ctx.globalAlpha=p.alpha*(0.82+0.28*glow);
      // kecerahan per titik, hue tetap murni terpisah
      ctx.fillStyle=p.red
        ? `rgb(${Math.round(245*p.bright)},${Math.round(51*p.bright)},${Math.round(46*p.bright)})`
        : `rgb(${Math.round(31*p.bright)},${Math.round(209*p.bright)},${Math.round(107*p.bright)})`;
      if(p.dx||p.dy||p.vx||p.vy){
        const springK=SPRING_K*(1-0.88*Math.max(stir.intensity,stir.cometEnv*0.92));
        const sub=Math.max(1,Math.min(6,Math.ceil(dtDraw/(1/120)))),
              h=dtDraw/sub;
        for(let sIdx=0;sIdx<sub;sIdx++){
          p.vx+=(-springK*p.dx-SPRING_C*p.vx)*h;
          p.vy+=(-springK*p.dy-SPRING_C*p.vy)*h;
          p.dx+=p.vx*h; p.dy+=p.vy*h;
        }
        const dm=Math.hypot(p.dx,p.dy), dmax=scale*0.84*0.95,
              dsoft=scale*0.84*0.45;
        if(dm>dsoft){ const mapped=dsoft+(dmax-dsoft)*
            Math.tanh((dm-dsoft)/(dmax-dsoft)), k=mapped/dm;
          p.dx*=k; p.dy*=k; }
        if(Math.abs(p.dx)<0.03&&Math.abs(p.dy)<0.03&&
           Math.abs(p.vx)<1&&Math.abs(p.vy)<1){ p.dx=p.dy=p.vx=p.vy=0; }
      }
      ctx.beginPath();
      ctx.arc(logoX(rx)+hop[0]+p.dx, logoY(ry)+hop[1]+p.dy, p.size*(0.92+0.20*glow), 0, Math.PI*2);
      ctx.fill();
    }
    ctx.globalAlpha=1;
  }
  function frame(now){
    raf=null;
    if(destroyed || !visible || document.hidden) return;
    last=now;
    draw(now);
    raf=requestAnimationFrame(frame);
  }
  function startFrame(){
    if(reduced || destroyed || raf || !visible || document.hidden || !points.length) return;
    last=performance.now(); raf=requestAnimationFrame(frame);
  }
  const onPointerMove=e=>{
    if(reduced||destroyed||!points.length) return;
    if(e.target.closest&&e.target.closest("button,a,.main-nav,.panel,.chat-panel")){
      lastPtr=null; stir.active=false; return; }
    const rect=canvas.getBoundingClientRect();
    const x=e.clientX-rect.left, y=e.clientY-rect.top, now=performance.now();
    if(logoGeom){
      const mx=x-logoGeom.ox, my=y-logoGeom.oy;
      const nd=(mx/(logoGeom.rx*1.9))**2+(my/(logoGeom.ry*1.9))**2;
      if(nd>1){ lastPtr=null; stir.lastMove=Math.min(stir.lastMove,performance.now()-50); return; }
      if(lastPtr&&lastPtr.id===e.pointerId){
        const dt=(now-lastPtr.t)/1000;
        if(dt>0.004&&dt<0.12){
          const pa=1-Math.exp(-dt*13); // EMA berbasis waktu, bukan per-event
          stir.vx+=((x-lastPtr.x)/dt-stir.vx)*pa;
          stir.vy+=((y-lastPtr.y)/dt-stir.vy)*pa;
          const a0=Math.atan2(lastPtr.y-logoGeom.oy,lastPtr.x-logoGeom.ox);
          const a1=Math.atan2(my,mx);
          let da=a1-a0;
          if(da>Math.PI)da-=Math.PI*2; else if(da<-Math.PI)da+=Math.PI*2;
          if(Math.hypot(mx,my)>logoGeom.rx*0.25){
            const av=14*Math.tanh((da/dt)/14); // soft cap kecepatan sudut
            stir.angVel+=(av-stir.angVel)*(1-Math.exp(-dt*9));
          }
          stir.lastMove=now; stir.active=true;
          stir.dragging=!!e.buttons;
          startFrame();
        }
      }
      stir.x=x; stir.y=y;
      if(!stir.init){ stir.sx=x; stir.sy=y; stir.init=true; }
    }
    lastPtr={id:e.pointerId,x,y,t:now};
  };
  addEventListener("pointermove",onPointerMove,{passive:true});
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
    document.addEventListener("visibilitychange",startFrame);
    addEventListener("resize",resize);
  }
  heroParticleCleanup=()=>{
    destroyed=true; io.disconnect();
    if(raf) cancelAnimationFrame(raf);
    removeEventListener("resize",resize);
    removeEventListener("pointermove",onPointerMove);
    document.removeEventListener("visibilitychange",startFrame);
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


/* ============ drone danau: logo partikel di tanjung, kamera drone orbit ============
   Skenario Arief: ia di tepi danau mengendarai drone; kamera drone
   mengelilingi logo partikel tD yang berdiri diam di tanjung kecil
   berumput. Elemen TIDAK mengelilingi logo dalam ring seragam, tapi
   ditempatkan variatif seperti tempat nyata (peta dunia, utara = -Z):
   danau besar di utara-barat, perbukitan di seberang danau (utara-
   barat laut) dan tenggara, rumpun pohon di timur laut, selatan, dan
   tenggara, daratan + jalan setapak berbatu ke selatan, reeds di
   petak-petak tepi air, bebek hanya berenang di danau. Kamera drone
   orbit 360 mengikuti scroll dengan radius/ketinggian berubah halus
   dan banking tipis; tiap sudut pemandangannya berbeda.
   Warna malam hijau DPT, bintang, bulan satu sisi, refleksi air.
   Bila WebGL gagal: fallback gradasi CSS + partikel 2D. */
let roomGLCleanup = null;
let roomStageStarted=false;
function initRoomStage(){
  if(roomStageStarted) return; roomStageStarted=true;
  const stage = document.querySelector(".room-stage");
  if(!stage){ if(heroParticleCleanup){heroParticleCleanup();heroParticleCleanup=null;} if(roomScrollCleanup){roomScrollCleanup();roomScrollCleanup=null;} return; }
  if(roomGLCleanup){ roomGLCleanup(); roomGLCleanup = null; }
  const canvas = stage.querySelector(".room-gl");
  let gl = null;
  const glOpts={antialias:!phoneLike(),alpha:false,powerPreference:"high-performance"};
  try{ gl = canvas && (canvas.getContext("webgl2",glOpts) || canvas.getContext("webgl",glOpts)); }catch(e){ gl = null; }
  if(!gl){ stage.classList.add("landscape-fallback"); initHeroParticles(); return; }
  const isGL2 = typeof WebGL2RenderingContext !== "undefined" && gl instanceof WebGL2RenderingContext;
  if(!isGL2 && !gl.getExtension("OES_element_index_uint")){ stage.classList.add("landscape-fallback"); initHeroParticles(); return; }

  /* Logo melayang golden ratio + proporsi ramping: glyph asli
     lebar/pendek (rasio tinggi/lebar ±0,77), jadi koordinat lokal
     disempitkan horizontal 0,84 dan ditinggikan vertikal 1,10;
     rasio baru ±1,00. Ukuran dihitung dari proyeksi kamera depan
     yang sebenarnya (radius 3,32, FOV 0,90 rad): desktop lebar
     23,6% layar (38,2/phi) dengan tinggi maks 38,2%, HP portrait
     lebar 38,2% agar kecil dan tidak overflow, landscape dibatasi
     tinggi 38,2%. Kaki tidak lagi menempel tanah/pedestal: celah
     udara di bawah logo = 38,2% tinggi glyph di atas tanah
     (GROUND_Y=-0,85), lalu float pelan menaik-turunkan massa. */
  const LOGO_BASE_W = 1.85;
  const LOGO_SLIM_X = 0.84, LOGO_TALL_Y = 1.10;
  const LOGO_GROUND_Y = -0.85;
  const LOGO = {x:0, y:0.22, z:0, w:1.22, h:1.22, ratio:1.0,
                bottom:-0.39, gap:0.46, widthFrac:0.236,
                scale:1.22/(LOGO_BASE_W*LOGO_SLIM_X)};
  const clamp01 = v => Math.max(0, Math.min(1, v));
  // Fase float bersama untuk partikel dan bayangan tanah, supaya
  // denyut bayangan selalu berlawanan dengan ketinggian logo.
  // Float dua tempo tidak sinkron kaku; bayangan memakai fase yang
  // sama agar tetap berlawanan lembut, bukan berdenyut mekanis.
  const logoFloatPhase=tS=>reduced?0:
    (Math.sin(tS*0.85+1.3)+0.45*Math.sin(tS*0.37+0.4))/1.45;
  function fitLogo(){
    const asp=Math.max(0.35,innerWidth/Math.max(1,innerHeight));
    const widthFrac=asp<0.75 ? 0.382
      : asp<1.33 ? 0.382-(asp-0.75)*(0.146/0.58)
      : Math.min(0.236,0.382/(asp*LOGO.ratio));
    // Iterasi kecil: jarak kamera depan bergantung pada pusat logo,
    // pusat bergantung pada tinggi glyph dan celah melayangnya.
    // Koreksi perspektif offset golden: bbox glyph terproyeksi
    // ±5-14% lebih lebar dari rumus bidang datar, jadi dikecilkan
    // agar lebar tampil nyata tepat di target golden-nya.
    const perspCorr=asp<0.75 ? 0.955
      : asp<1.33 ? 0.955-(asp-0.75)*(0.045/0.58)
      : Math.max(0.88,0.91-Math.max(0,asp-1.6)*0.054);
    let y=LOGO.y, w=LOGO.w, h=LOGO.h;
    for(let i=0;i<4;i++){
      const dist=Math.hypot(3.32,0.418-y);
      w=widthFrac*perspCorr*2*dist*Math.tan(0.45)*asp;
      h=w*LOGO.ratio;
      y=LOGO_GROUND_Y+0.382*h+h/2;
    }
    LOGO.widthFrac=widthFrac;
    LOGO.w=w; LOGO.h=h; LOGO.y=y;
    LOGO.gap=0.382*h;
    LOGO.bottom=LOGO_GROUND_Y+LOGO.gap;
    LOGO.scale=LOGO.w/(LOGO_BASE_W*LOGO_SLIM_X);
  }
  fitLogo();
  let destroyed = false, visible = true, raf = null, last = performance.now();
  let renderScale = 1, frameEma = 16.7, frameCount = 0;
  let adaptiveWarmUntil = performance.now()+2500;
  let current = 0, target = 0, glReady = false, fallbackDone = false;
  const loadState = {done:0, total:100};
  window.__dptRoomFrames = loadState;

  /* ---- matriks minimal (column-major) ---- */
  // Matriks ditulis ke buffer yang disiapkan sekali (tanpa alokasi
  // per frame): persp/look/mul mengisi array tujuan yang sama.
  const M = {
    persp(o,fovy, asp, n, f){ const t=1/Math.tan(fovy/2), d=1/(n-f);
      o[0]=t/asp;o[1]=0;o[2]=0;o[3]=0; o[4]=0;o[5]=t;o[6]=0;o[7]=0;
      o[8]=0;o[9]=0;o[10]=(f+n)*d;o[11]=-1; o[12]=0;o[13]=0;o[14]=2*f*n*d;o[15]=0;
      return o; },
    look(o,e,c,up){ let zx=e[0]-c[0],zy=e[1]-c[1],zz=e[2]-c[2]; let l=Math.hypot(zx,zy,zz); zx/=l;zy/=l;zz/=l;
      let xx=up[1]*zz-up[2]*zy, xy=up[2]*zx-up[0]*zz, xz=up[0]*zy-up[1]*zx; l=Math.hypot(xx,xy,xz)||1; xx/=l;xy/=l;xz/=l;
      const yx=zy*xz-zz*xy, yy=zz*xx-zx*xz, yz=zx*xy-zy*xx;
      o[0]=xx;o[1]=yx;o[2]=zx;o[3]=0; o[4]=xy;o[5]=yy;o[6]=yz;o[7]=0;
      o[8]=xz;o[9]=yz;o[10]=zz;o[11]=0;
      o[12]=-(xx*e[0]+xy*e[1]+xz*e[2]); o[13]=-(yx*e[0]+yy*e[1]+yz*e[2]);
      o[14]=-(zx*e[0]+zy*e[1]+zz*e[2]); o[15]=1;
      return o; },
    mul(o,a,b){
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

  /* Latar = tempat nyata asimetris yang di-raycast per piksel dari
     kamera drone: bidang tanah/air dengan garis pantai (tanjung logo,
     daratan selatan-timur, danau utara-barat), perbukitan dan rumpun
     pohon hanya pada sektor azimuth tertentu (masker sektor), bukan
     ring mengelilingi logo. Azimuth th=atan(x,-z): 0 utara, +90 timur,
     180 selatan, -90 barat. */
  const bgProg = program(
    `attribute vec2 aPos; varying vec2 vNdc;
     void main(){ vNdc=aPos; gl_Position=vec4(aPos,0.999,1.0); }`,
    `precision highp float; varying vec2 vNdc;
     uniform vec3 uCam; uniform vec3 uFwd; uniform vec3 uRight; uniform vec3 uUp;
     uniform float uTan; uniform float uAsp; uniform float uTime;
     uniform vec3 uLogoShadow; // x=kekuatan, y/z=radius elips tanah
     uniform vec4 uDucks[3];
     const float GROUND_Y=-0.85;
     float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
     float hash3(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
     float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
       return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                  mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
     float fbm(vec2 p){ float v=0.0,a=0.5;
       for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.03+vec2(17.3,9.1); a*=0.5; } return v; }
     float ridge(float th,float seed){
       return 0.58+0.27*sin(th*3.0+seed)+0.21*sin(th*5.0+seed*2.7)
             +0.15*sin(th*9.0+seed*5.1)+0.09*sin(th*17.0+seed*9.3)
             +0.045*sin(th*29.0+seed*3.7); }
     // masker sektor: elemen hanya ada di arah tertentu, bukan ring penuh
     float sector(float th,float center,float width){
       float d=atan(sin(th-center),cos(th-center));
       return smoothstep(width,width*0.42,abs(d)); }
     float cylT(vec3 o,vec3 d,float R){
       float b=dot(o.xz,d.xz); float c=dot(o.xz,o.xz)-R*R;
       float disc=b*b-c; if(disc<0.0) return -1.0;
       float t=-b+sqrt(disc); return t>0.0?t:-1.0; }
     // siluet pada radius R yang hanya muncul di sektor [center+-width]
     float sectorTop(vec3 o,vec3 d,float R,float amp,float seed,float jag,
                     float center,float width){
       float t=cylT(o,d,R); if(t<0.0) return -999.0;
       vec3 hit=o+d*t;
       float th=atan(hit.x,-hit.z);
       float m=sector(th,center,width);
       if(m<0.003) return -999.0;
       float top=GROUND_Y+(ridge(th,seed)*amp
                +jag*sin(th*90.0+seed*13.0)+jag*0.6*sin(th*173.0+seed*7.0))*m;
       return hit.y<top ? t : -999.0; }
     // garis pantai: <0 darat, >0 danau. Tanjung logo + daratan selatan
     // dan timur + tanjung timur laut; sisanya (utara-barat) danau.
     float landSDF(vec2 p){
       float tanjung=length((p-vec2(0.8,3.4))/vec2(3.1,4.8))-1.0
       +0.10*sin(atan(p.y-3.4,p.x-0.8)*5.0+1.7)+0.06*sin(atan(p.y-3.4,p.x-0.8)*9.0);
       float selatan=(5.4+0.8*sin(p.x*0.5+1.2)-p.y)*0.55;
       float timur=(6.4+0.9*sin(p.y*0.45+0.6)-p.x)*0.55;
       float timurLaut=length((p-vec2(8.0,-4.8))/vec2(4.6,3.1))-1.0;
       return min(min(tanjung,selatan),min(timur,timurLaut)); }
     vec3 skyColor(vec3 dir){
       float e=clamp(dir.y,-0.2,1.0);
       vec3 col=mix(vec3(0.07,0.52,0.37),vec3(0.008,0.065,0.045),
                    pow(smoothstep(-0.02,0.75,e),0.62));
       // cahaya horizon di atas danau (barat laut): berpindah sisi saat orbit
       vec3 L=normalize(vec3(-0.45,0.05,-1.0));
       float g=max(dot(dir,L),0.0);
       col+=vec3(0.10,0.55,0.36)*(pow(g,7.0)*0.55+pow(g,42.0)*0.65);
       // bulan pucat di barat: penanda orientasi, hanya satu sisi langit
       vec3 Md=normalize(vec3(-0.85,0.42,-0.28));
       float md=dot(dir,Md);
       col+=vec3(0.75,0.92,0.85)*smoothstep(0.9993,0.99965,md)*0.85;
       col+=vec3(0.30,0.55,0.45)*pow(max(md,0.0),180.0)*0.35;
       // aksen merah hemat: lentera jauh di tepi daratan tenggara
       vec3 Rd=normalize(vec3(0.78,0.012,0.62));
       float rd=max(dot(dir,Rd),0.0);
       col+=vec3(0.85,0.16,0.12)*pow(rd,900.0)*0.9;
       col+=vec3(0.55,0.08,0.06)*pow(rd,90.0)*0.16;
       return col; }
     float duckShape(vec2 q){
       float body=length(q/vec2(0.95,0.40))-1.0;
       float head=length((q-vec2(0.78,0.48))/vec2(0.30,0.32))-1.0;
       float neck=length((q-vec2(0.58,0.24))/vec2(0.30,0.42))-1.0;
       float beak=length((q-vec2(1.08,0.44))/vec2(0.30,0.11))-1.0;
       float tail=length((q-vec2(-0.88,0.20))/vec2(0.38,0.20))-1.0;
       return min(body,min(head,min(neck,min(beak,tail)))); }
     // bukit + pohon per sektor; mengembalikan t terdekat, kind via out tidak
     // dipakai: pemanggil membandingkan sendiri agar refleksi bisa memakai ulang
     float hillsT(vec3 o,vec3 d){
       float t=1e9;
       float a=sectorTop(o,d,26.0,6.2,1.7,0.03,-0.55,1.32); // seberang danau U-BL
       float b=sectorTop(o,d,19.0,4.2,4.2,0.02, 2.45,0.80); // bukit tenggara
       float c=sectorTop(o,d,17.0,2.6,6.1,0.02, 1.30,0.55); // bukit timur rendah
       if(a>0.0) t=min(t,a); if(b>0.0) t=min(t,b); if(c>0.0) t=min(t,c);
       return t>1e8?-999.0:t; }
     float treesT(vec3 o,vec3 d){
       float t=1e9;
       float a=sectorTop(o,d,9.5,1.05,7.9,0.06, 0.65,0.40); // rumpun timur laut
       float b=sectorTop(o,d,8.8,1.15,3.3,0.06, 3.05,0.52); // rumpun selatan
       float c=sectorTop(o,d,11.0,1.0,5.6,0.06, 2.35,0.42); // rumpun tenggara
       float e=sectorTop(o,d,13.0,0.9,9.4,0.06,-1.95,0.68); // seberang danau barat
       if(a>0.0) t=min(t,a); if(b>0.0) t=min(t,b);
       if(c>0.0) t=min(t,c); if(e>0.0) t=min(t,e);
       return t>1e8?-999.0:t; }
     void main(){
       vec3 dir=normalize(uFwd+uRight*(vNdc.x*uTan*uAsp)+uUp*(vNdc.y*uTan));
       vec3 col=skyColor(dir);
       // bintang titik bulat pada bola langit (bukan kotak)
       vec3 sp=dir*70.0; vec3 cell=floor(sp); float h=hash3(cell);
       float star=step(0.9975,h)*smoothstep(0.02,0.30,dir.y)
                 *smoothstep(0.42,0.05,length(fract(sp)-0.5));
       star*=0.55+0.45*sin(uTime*0.7+h*40.0);
       col+=vec3(0.85,1.0,0.92)*star*0.75;
       vec2 cp=dir.xz/(abs(dir.y)+0.38)*1.15;
       float cloud=fbm(cp+vec2(uTime*0.006,0.0));
       col=mix(col,vec3(0.012,0.10,0.07),
               smoothstep(0.45,0.85,cloud)*0.42*smoothstep(0.0,0.55,dir.y));
       // permukaan terdekat: tanah/danau, rumpun pohon, perbukitan sektor
       float tGround = dir.y<-0.0005 ? (GROUND_Y-uCam.y)/dir.y : -1.0;
       float tTree = treesT(uCam,dir);
       float tHill = hillsT(uCam,dir);
       float tBest=1e9; int kind=0; // 1 tanah/air 2 pohon 3 bukit
       if(tHill>0.0&&tHill<tBest){ tBest=tHill; kind=3; }
       if(tTree>0.0&&tTree<tBest){ tBest=tTree; kind=2; }
       if(tGround>0.0&&tGround<tBest){ tBest=tGround; kind=1; }
       vec3 fogCol=vec3(0.05,0.30,0.22);
       if(kind==3||kind==2){
         vec3 hit=uCam+dir*tBest;
         float th=atan(hit.x,-hit.z);
         vec3 base = kind==3 ? vec3(0.012,0.15,0.105) : vec3(0.002,0.034,0.024);
         float vgrad=clamp((hit.y-GROUND_Y)/max(1.0,tBest*0.16),0.0,1.0);
         base*=0.72+0.5*vgrad;
         base*=0.9+0.2*noise(vec2(th*(kind==2?160.0:36.0),hit.y*2.2));
         float fog=1.0-exp(-tBest*0.020);
         col=mix(base,fogCol,fog*0.72);
       } else if(kind==1){
         vec3 wp=uCam+dir*tBest;
         float s=landSDF(wp.xz);
         if(s<0.0){
           // daratan tidak flat: petak besar lembap/kering, rumpun
           // skala menengah, tekstur mikro, bercak tanah jarang,
           // lumut dekat tepi air, embun sangat hemat kena cahaya.
           float patch=fbm(wp.xz*0.55);
           float clump=noise(wp.xz*1.7+vec2(7.3,2.9))
                      *0.65+noise(wp.xz*3.9+vec2(1.7,8.4))*0.35;
           float micro=noise(wp.xz*13.0);
           vec3 grass=mix(vec3(0.004,0.052,0.033),vec3(0.016,0.155,0.092),patch);
           grass=mix(grass,vec3(0.030,0.205,0.105),
                     smoothstep(0.55,0.85,clump)*0.55);
           grass=mix(grass,vec3(0.002,0.030,0.024),
                     smoothstep(0.62,0.30,clump)*0.45);
           grass*=0.78+0.38*micro;
           float dirt=smoothstep(0.66,0.88,patch*0.6+clump*0.55);
           grass=mix(grass,vec3(0.045,0.038,0.020),dirt*0.5);
           grass=mix(grass,vec3(0.010,0.115,0.085),
                     smoothstep(-0.85,-0.10,s)*0.45);
           float dew=step(0.986,noise(wp.xz*42.0))
                    *smoothstep(0.45,0.9,clump);
           grass+=vec3(0.10,0.22,0.16)*dew*0.35;
           col=grass;
           col=mix(col,vec3(0.16,0.19,0.12),smoothstep(-0.38,-0.02,s)*0.75);
           float px=0.55*sin(wp.z*0.75+0.4);
           float path=smoothstep(0.32,0.18,abs(wp.x-px))
                     *smoothstep(0.75,1.15,wp.z)*smoothstep(8.6,7.4,wp.z);
           col=mix(col,vec3(0.10,0.11,0.075),path*0.8);
           float k=floor((wp.z-1.1)/0.85);
           vec2 sc=vec2(0.55*sin((1.1+k*0.85)*0.75+0.4),1.1+k*0.85);
           float stone=smoothstep(0.30,0.22,length(wp.xz-sc))
                      *step(0.0,k)*step(k,8.0);
           col=mix(col,vec3(0.20,0.23,0.20),stone*0.9);
           float mound=smoothstep(1.02,0.42,length(wp.xz));
           col=mix(col,vec3(0.03,0.20,0.12),mound*0.22);
           // Bayangan lembut logo melayang di tanah tanjung, sedikit
           // bergeser ke tenggara menjauhi cahaya horizon barat laut.
           // Kekuatan/radius berdenyut berlawanan fase float logo.
           vec2 shP=(wp.xz-vec2(0.07,0.09))/max(uLogoShadow.yz,vec2(0.05));
           float shD=dot(shP,shP);
           float shadow=(1.0-smoothstep(0.18,1.0,shD))*uLogoShadow.x;
           col*=1.0-shadow;
           col=mix(col,fogCol,(1.0-exp(-tBest*0.020))*0.55);
         } else {
           // danau: refleksi langit/bukit/pohon sektor dari titik air nyata
           float n1=noise(wp.xz*1.7+vec2(uTime*0.10,uTime*0.06));
           float n2=noise(wp.xz*4.3-vec2(uTime*0.07,0.0));
           vec3 nrm=normalize(vec3((n1-0.5)*0.16+(n2-0.5)*0.07,1.0,(n2-0.5)*0.16));
           vec3 refl=reflect(dir,nrm); refl.y=abs(refl.y);
           vec3 reflCol=skyColor(refl);
           if(treesT(wp,refl)>0.0) reflCol=mix(reflCol,vec3(0.004,0.045,0.034),0.75);
           else if(hillsT(wp,refl)>0.0) reflCol=mix(reflCol,vec3(0.010,0.09,0.065),0.6);
           float fres=pow(1.0-max(dot(-dir,nrm),0.0),2.0);
           vec3 deep=mix(vec3(0.012,0.13,0.095),vec3(0.003,0.045,0.034),
                         clamp(tBest/22.0,0.0,1.0));
           col=mix(deep,reflCol,0.30+0.62*fres);
           float sparkle=pow(noise(wp.xz*9.0+vec2(0.0,uTime*0.25)),16.0);
           col+=vec3(0.35,0.8,0.6)*sparkle*0.10;
           // buih tipis di garis pantai
           float foam=smoothstep(0.30,0.03,s)
                     *(0.4+0.6*noise(wp.xz*7.0+vec2(uTime*0.15,0.0)));
           col+=vec3(0.45,0.75,0.60)*foam*0.10;
           col=mix(col,fogCol,(1.0-exp(-tBest*0.020))*0.55);
         }
       }
       // bebek hanya di danau (posisi dunia diproyeksikan di JS)
       vec2 ap=vec2(vNdc.x*uAsp,vNdc.y);
       for(int i=0;i<3;i++){
         vec4 dk=uDucks[i]; if(dk.z<=0.0) continue;
         vec2 c=vec2(dk.x*uAsp,dk.y);
         vec2 q=(ap-c)/dk.z; q.x*=dk.w;
         float rip=sin(length((ap-c)*vec2(1.0,2.6))/dk.z*7.0-uTime*2.4)*0.5+0.5;
         float ripMask=exp(-length((ap-c)*vec2(1.0,2.6))/dk.z*1.15)*pow(rip,6.0);
         col+=vec3(0.30,0.75,0.55)*ripMask*0.09;
         vec2 rq=q; rq.y=-q.y-0.55;
         col=mix(col,vec3(0.004,0.05,0.038),
                 smoothstep(0.06,-0.06,duckShape(rq))*0.32);
         col=mix(col,vec3(0.002,0.022,0.016),
                 smoothstep(0.06,-0.06,duckShape(q))*0.95);
       }
       col=mix(col,fogCol,exp(-abs(dir.y)*22.0)*0.16);
       float vig=smoothstep(1.55,0.45,length(vec2(vNdc.x*0.72,vNdc.y+0.05)));
       col*=0.46+0.54*vig;
       gl_FragColor=vec4(col,1.0); }`);
  const bgBuf=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,bgBuf);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);

  /* Titik kecil padat seperti glyph Emotion: ukuran/alpha bervariasi
     per partikel dan per lapis kedalaman, tepi lembut (bukan kotak/
     kelap-kelip), massa terasa menyatu. */
  const ptProg = program(
    `attribute vec3 aPos; attribute vec3 aCol; attribute vec2 aDot;
     attribute float aPhase; attribute float aGlow;
     uniform mat4 uMVP; uniform float uSize; uniform float uH;
     uniform float uCamDist; uniform float uTime;
     varying vec3 vCol; varying float vAlpha;
     void main(){ vec4 mv=uMVP*vec4(aPos,1.0); gl_Position=mv;
       // Peneduh kedalaman: titik terdekat kamera paling terang &
       // pekat, yang jauh meredup. Dari sisi D merah, merah dekat
       // mendominasi; hijau jauh hanya mengintip redup di celah.
       float rel=-mv.z-uCamDist; // <0 lebih dekat dari pusat logo
       float shade=clamp(1.06-rel*0.85,0.30,1.14);
       float gf=0.55+fract(aPhase*0.371)*1.05;
       float glow=pow(0.5+0.5*sin(uTime*gf+aPhase*2.7),2.0);
       vCol=mix(aCol*shade*(0.78+0.42*glow),vec3(1.0,0.99,0.97),clamp(aGlow,0.0,1.0)*0.38);
       vAlpha=aDot.y*clamp(1.04-rel*0.80,0.25,1.0)*(0.82+0.28*glow+0.35*clamp(aGlow,0.0,1.0));
       gl_PointSize=clamp(uSize*aDot.x*(1.05+0.30*glow)*uH/max(0.4,-mv.z),1.0,7.0); }`,
    `precision mediump float; varying vec3 vCol; varying float vAlpha;
     void main(){ vec2 c=gl_PointCoord-0.5; float d=dot(c,c);
       if(d>0.25) discard;
       // sprite bulat: inti pekat kecil + tepi lembut sempit,
       // celah antar titik tetap terlihat (bukan blok solid)
       float core=smoothstep(0.25,0.15,d);
       float alpha=vAlpha*(0.42+0.58*core);
       if(alpha<0.16) discard; // alpha-test: tepi pudar tidak menulis depth
       gl_FragColor=vec4(vCol,alpha); }`);

  /* Rerumputan natural = bilah pita melengkung 3 segmen (bukan
     segitiga jarum): lebar pangkal bervariasi, meruncing lembut
     ke ujung, melengkung bezier + puntir halus, tumbuh berkelompok
     rumpun dengan celah antar-rumpun, tinggi condong pendek dengan
     sedikit bilah menjulang. aData: x=t sepanjang bilah, y=fase,
     z=tint per bilah (2=kepala biji reed), w=kelenturan angin.
     Angin = hembusan berjalan melintasi tanah + osilasi per bilah
     beda frekuensi, jadi tidak bergoyang serempak. Tepi bilah dan
     bilah sangat dekat kamera dilembutkan alpha (rasa depth/blur
     foreground) agar tidak menutup logo/teks. Tetap sektor tertentu:
     tanjung logo, daratan selatan, reeds tepi air; bukan ring. */
  const grassProg = program(
    `attribute vec3 aPos; attribute vec4 aData; attribute float aEdge;
     uniform mat4 uMVP; uniform float uTime;
     varying float vT; varying float vTint; varying float vDist; varying float vEdge;
     void main(){ vT=aData.x; vTint=aData.z; vEdge=aEdge;
       vec3 p=aPos; float t=aData.x;
       float freq=0.85+0.65*fract(aData.y*0.371);
       float gust=0.5+0.5*sin(uTime*0.55-(p.x*0.50+p.z*0.34));
       gust=0.30+0.95*gust*gust;
       float windBend=(sin(uTime*freq+aData.y)
                  +0.45*sin(uTime*freq*2.27+aData.y*1.71))
                 *0.042*aData.w*gust*t*t;
       float flutter=sin(uTime*(freq*1.9)+aData.y*2.3)*0.010*aData.w*t*t*t;
       p.x+=0.94*windBend-0.34*flutter; p.z+=0.34*windBend+0.94*flutter;
       p.y-=windBend*windBend*2.4*t;
       vec4 mv=uMVP*vec4(p,1.0); vDist=-mv.z; gl_Position=mv; }`,
    `precision mediump float;
     varying float vT; varying float vTint; varying float vDist; varying float vEdge;
     void main(){
       vec3 root=vec3(0.002,0.026,0.018);
       vec3 mid =vec3(0.008,0.105,0.064);
       vec3 tip =vec3(0.045,0.275,0.150);
       vec3 col=mix(root,mid,smoothstep(0.0,0.55,vT));
       col=mix(col,tip,pow(vT,1.7));
       // variasi per bilah: teal gelap <-> hijau terang <-> pucat kering
       col=mix(col,vec3(0.004,0.070,0.075),smoothstep(0.45,0.0,vTint)*0.55);
       col=mix(col,vec3(0.075,0.190,0.070),smoothstep(0.72,1.0,vTint)*0.45);
       // cahaya bulan/horizon menyentuh ujung, pangkal tetap teduh
       col+=vec3(0.020,0.075,0.050)*pow(vT,3.0)*(0.45+0.55*vTint);
       if(vTint>1.5) col=mix(vec3(0.030,0.022,0.012),
                             vec3(0.085,0.058,0.028),vT); // kepala biji
       col=mix(col,vec3(0.05,0.30,0.22),(1.0-exp(-vDist*0.020))*0.6);
       float alpha=1.0-0.38*abs(vEdge);
       alpha*=0.42+0.58*smoothstep(0.55,1.45,vDist);
       alpha*=1.0-0.18*smoothstep(0.85,1.0,vT);
       gl_FragColor=vec4(col,alpha); }`);
  let grass = null;
  function buildGrass(){
    const mobile = phoneLike();
    const pos=[], data=[], edge=[];
    let seed=987654321; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; };
    const gauss=()=>(rnd()+rnd()+rnd()-1.5)/1.5; // -1..1 condong tengah
    let bladeCount=0;
    // satu bilah: pita 3 segmen mengikuti lengkung kuadratik,
    // lebar menyempit halus, bidang bilah memuntir sedikit.
    const blade=(bx,bz,baseY,h,w,leanDir,leanAmt,tint,flex,seedHead)=>{
      bladeCount++;
      const ph=rnd()*6.283;
      const droop=0.10+rnd()*0.30;               // ujung menunduk
      const twist=(rnd()-0.5)*1.15;
      const faceA=rnd()*Math.PI;                 // arah bidang bilah
      const tipX=bx+Math.cos(leanDir)*leanAmt;
      const tipZ=bz+Math.sin(leanDir)*leanAmt;
      const tipY=baseY+h*(1-droop*Math.min(1,leanAmt*1.6));
      const ctlX=bx+Math.cos(leanDir)*leanAmt*0.22;
      const ctlZ=bz+Math.sin(leanDir)*leanAmt*0.22;
      const ctlY=baseY+h*0.58;
      const levels=[0,0.34,0.68];
      const ring=[];
      for(const t of levels){
        const u=1-t;
        const cx=u*u*bx+2*u*t*ctlX+t*t*tipX;
        const cy=u*u*baseY+2*u*t*ctlY+t*t*tipY;
        const cz=u*u*bz+2*u*t*ctlZ+t*t*tipZ;
        const half=w*0.5*Math.pow(1-t,0.72)*(0.86+0.14*Math.sin(t*2.4));
        const a=faceA+twist*t;
        const sx=Math.cos(a)*half, sz=Math.sin(a)*half;
        ring.push([cx-sx,cy,cz-sz,t,-1],[cx+sx,cy,cz+sz,t,1]);
      }
      const tip=[tipX,tipY,tipZ,1,0];
      const push=v=>{ pos.push(v[0],v[1],v[2]);
        data.push(v[3],ph,tint,flex); edge.push(v[4]); };
      for(let i=0;i<2;i++){
        push(ring[i*2]); push(ring[i*2+1]); push(ring[i*2+2]);
        push(ring[i*2+1]); push(ring[i*2+3]); push(ring[i*2+2]);
      }
      push(ring[4]); push(ring[5]); push(tip);
      // sebagian reed berkepala biji: belah ketupat kecil gelap
      // hangat di dekat ujung, ikut fase/kelenturan bilahnya.
      if(seedHead){
        const hx=bx+(tipX-bx)*0.86, hz=bz+(tipZ-bz)*0.86;
        const hy=baseY+(tipY-baseY)*0.86;
        const hw=0.020+rnd()*0.012, hh=0.075+rnd()*0.05;
        const a=faceA, sx=Math.cos(a)*hw, sz=Math.sin(a)*hw;
        const head=[[hx,hy-hh,hz,0.82,0],[hx-sx,hy,hz-sz,0.92,-1],
                    [hx+sx,hy,hz+sz,0.92,1],[hx,hy+hh,hz,1,0]];
        const pushH=v=>{ pos.push(v[0],v[1],v[2]);
          data.push(v[3],ph,2,flex); edge.push(v[4]); };
        pushH(head[0]); pushH(head[1]); pushH(head[2]);
        pushH(head[1]); pushH(head[3]); pushH(head[2]);
      }
    };
    /* Rumpun: pusat + sebaran gauss, arah rebah & tint berbagi
       dalam rumpun dengan jitter per bilah; antar-rumpun ada celah
       tanah terlihat, kerapatan tidak merata seperti rumput asli. */
    const clump=(cx,cz,baseY,radius,count,hMin,hMax,wBase,reed)=>{
      const leanDir=rnd()*Math.PI*2;
      const tintBase=0.15+rnd()*0.7;
      const hBias=0.75+rnd()*0.55;
      for(let i=0;i<count;i++){
        const bx=cx+gauss()*radius, bz=cz+gauss()*radius;
        if(Math.hypot(bx,bz)<0.70) continue;              // lingkaran logo
        if(bz>0.75 && Math.abs(bx-0.55*Math.sin(bz*0.75+0.4))<0.46) continue;
        const h=(hMin+(hMax-hMin)*Math.pow(rnd(),1.55))*hBias;
        const w=wBase*(0.7+rnd()*0.85)*(0.8+h*0.35);
        blade(bx,bz,baseY,h,w,
              leanDir+(rnd()-0.5)*1.5,
              h*(0.10+rnd()*0.42),
              Math.max(0,Math.min(1,tintBase+(rnd()-0.5)*0.45)),
              0.55+rnd()*0.95,
              reed && rnd()<0.13);
      }
    };
    // tanjung logo: rumpun tersebar di elips tanjung, celah alami
    const nClumpT=mobile?62:112;
    for(let i=0,placed=0;i<nClumpT*5&&placed<nClumpT;i++){
      const a=rnd()*Math.PI*2, r=Math.sqrt(rnd());
      const cx=0.8+Math.cos(a)*r*2.8, cz=3.4+Math.sin(a)*r*4.4;
      if(Math.hypot(cx,cz)<0.85) continue;
      clump(cx,cz,-0.85,0.16+rnd()*0.30,
            Math.round((mobile?6:9)*(0.5+rnd())),0.20,0.64,0.030,false);
      placed++;
    }
    // daratan selatan: rumpun lebih jarang, sebagian petak kosong
    const nClumpS=mobile?40:72;
    for(let i=0;i<nClumpS;i++){
      const cx=-5.5+rnd()*11, cz=5.2+rnd()*4.2;
      if(rnd()<0.22) continue;
      clump(cx,cz,-0.85,0.20+rnd()*0.38,
            Math.round((mobile?6:8)*(0.5+rnd())),0.22,0.72,0.032,false);
    }
    // reeds tepi air: sub-rumpun tinggi tidak sama rata; dua flank
    // timur/barat untuk kedalaman foreground saat orbit, offset dari glyph dan
    // dilembutkan alpha saat sangat dekat kamera.
    const reedPatches=[[-2.2,-0.5],[-2.9,1.7],[-1.6,-2.3],[2.9,-1.5],[5.2,2.4],
                       [3.35,1.25],[-3.45,-1.15]];
    for(const [cx,cz] of reedPatches){
      const sub=mobile?3:4;
      for(let sIdx=0;sIdx<sub;sIdx++){
        const a=rnd()*Math.PI*2, r=rnd()*0.55;
        clump(cx+Math.cos(a)*r,cz+Math.sin(a)*r,-0.88,0.14+rnd()*0.22,
              Math.round((mobile?26:42)*(0.55+rnd()*0.8)),
              0.62,1.18,0.040,true);
      }
    }
    grass={ n:pos.length/3, blades:bladeCount, posBuf:gl.createBuffer(),
            dataBuf:gl.createBuffer(), edgeBuf:gl.createBuffer() };
    const up=(buf,arr)=>{ gl.bindBuffer(gl.ARRAY_BUFFER,buf);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW); };
    up(grass.posBuf,pos); up(grass.dataBuf,data); up(grass.edgeBuf,edge);
  }
  buildGrass();
  // Lokasi uniform/attribute dicari sekali, bukan tiap frame:
  // getUniformLocation/getAttribLocation per frame itu kerja
  // string+driver yang murni terbuang.
  const GL_LOC={
    bg:{aPos:gl.getAttribLocation(bgProg,"aPos"),
      uCam:gl.getUniformLocation(bgProg,"uCam"),
      uFwd:gl.getUniformLocation(bgProg,"uFwd"),
      uRight:gl.getUniformLocation(bgProg,"uRight"),
      uUp:gl.getUniformLocation(bgProg,"uUp"),
      uTan:gl.getUniformLocation(bgProg,"uTan"),
      uAsp:gl.getUniformLocation(bgProg,"uAsp"),
      uTime:gl.getUniformLocation(bgProg,"uTime"),
      uLogoShadow:gl.getUniformLocation(bgProg,"uLogoShadow"),
      uDucks:gl.getUniformLocation(bgProg,"uDucks")},
    grass:{aPos:gl.getAttribLocation(grassProg,"aPos"),
      aData:gl.getAttribLocation(grassProg,"aData"),
      aEdge:gl.getAttribLocation(grassProg,"aEdge"),
      uMVP:gl.getUniformLocation(grassProg,"uMVP"),
      uTime:gl.getUniformLocation(grassProg,"uTime")},
    pt:{aPos:gl.getAttribLocation(ptProg,"aPos"),
      aCol:gl.getAttribLocation(ptProg,"aCol"),
      aDot:gl.getAttribLocation(ptProg,"aDot"),
      aPhase:gl.getAttribLocation(ptProg,"aPhase"),
      aGlow:gl.getAttribLocation(ptProg,"aGlow"),
      uTime:gl.getUniformLocation(ptProg,"uTime"),
      uMVP:gl.getUniformLocation(ptProg,"uMVP"),
      uSize:gl.getUniformLocation(ptProg,"uSize"),
      uCamDist:gl.getUniformLocation(ptProg,"uCamDist"),
      uH:gl.getUniformLocation(ptProg,"uH")}
  };
  /* ---- Cursor wake ala Emotion Agency (versi original DPT) ----
     Jejak kursor membengkokkan gambar adegan di belakangnya,
     memisahkan warna RGB di tepi gelombang, dan lapisan ASCII
     muncul menembus di dalam jejak. Medan kecepatan satu pass
     (ping-pong tekstur resolusi seperempat, RGBA8 terenkode),
     adegan dirender ke framebuffer lalu dikomposit dengan
     distorsi. Gagal FBO = render langsung seperti semula. */
  const wakeOn = !reduced && matchMedia("(pointer:fine)").matches;
  let wakeOK=false, wakeW=0, wakeH=0, fieldW=0, fieldH=0, fieldIdx=0;
  let sceneTex=null, sceneFBO=null, sceneDepth=null;
  const fieldTex=[null,null], fieldFBO=[null,null];
  const wakeSplats=[]; let wakeLast=null, wakeLastDraw=performance.now();
  let wakeTarget=null, wakeSmooth=null, wakeVel={x:0,y:0};
  const wakeFieldProg = wakeOn ? program(
    `attribute vec2 aPos; varying vec2 vUv;
     void main(){ vUv=aPos*0.5+0.5; gl_Position=vec4(aPos,0.0,1.0); }`,
    `precision highp float; varying vec2 vUv;
     uniform sampler2D uField; uniform float uDt; uniform float uAsp;
     uniform vec4 uSplat[8];
     void main(){
       vec4 prev=texture2D(uField,vUv);
       vec2 vel=(prev.rg*2.0-1.0)*3.0;
       vec2 advUv=vUv-vel*uDt*0.10;
       vec4 adv=texture2D(uField,advUv);
       vel=(adv.rg*2.0-1.0)*3.0;
       float energy=adv.b;
       float decay=exp(-uDt*0.95);
       vel*=decay; energy*=exp(-uDt*0.80);
       for(int i=0;i<8;i++){
          vec4 s=uSplat[i];
         vec2 d=(vUv-s.xy)*vec2(uAsp,1.0);
         float g=exp(-dot(d,d)/0.0016);
         vel+=s.zw*g*0.9;
         energy+=g*(0.020+min(1.0,length(s.zw)*0.30));
       }
       vel=mix((prev.rg*2.0-1.0)*3.0,vel,0.45);
       energy=mix(prev.b,energy,0.40);
       float vl=length(vel);
       if(vl>3.0) vel*=3.0/vl;
       energy=clamp(energy,0.0,1.0);
       gl_FragColor=vec4(vel/6.0+0.5,energy,1.0);
     }`) : null;
  const wakeCompProg = wakeOn ? program(
    `attribute vec2 aPos; varying vec2 vUv;
     void main(){ vUv=aPos*0.5+0.5; gl_Position=vec4(aPos,0.0,1.0); }`,
    `precision highp float; varying vec2 vUv;
     uniform sampler2D uScene; uniform sampler2D uField;
     uniform vec2 uRes; uniform float uTime;
     float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
     void main(){
       vec4 f=texture2D(uField,vUv);
       vec2 vel=(f.rg*2.0-1.0)*3.0;
       float energy=f.b;
       vec2 offset=vel*0.0012;
       vec2 uv=vUv-offset;
       vec2 dir=vel/max(length(vel),0.001);
       float ca=0.0;
       vec3 col;
       col.r=texture2D(uScene,uv+dir*ca).r;
       col.g=texture2D(uScene,uv+dir*ca*0.25).g;
       col.b=texture2D(uScene,uv-dir*ca).b;
       // Lapisan ASCII hanya di dalam jejak gelombang.
       vec2 px=vUv*uRes;
       float cell=8.0;
       vec2 cid=floor(px/cell);
       vec2 cf=fract(px/cell);
       float h=hash(cid);
       float lum=dot(col,vec3(0.299,0.587,0.114));
       float glyph=0.0;
       if(h<0.25) glyph=step(abs(cf.x-cf.y),0.14);              // garis miring
       else if(h<0.5) glyph=step(abs(cf.x+cf.y-1.0),0.14);      // miring balik
       else if(h<0.75) glyph=max(step(abs(cf.x-0.5),0.09),
                                 step(abs(cf.y-0.5),0.09));     // silang
       else glyph=step(length(cf-0.5),0.20);                    // titik
       float mask=smoothstep(0.25,0.75,energy)*step(0.45,h+lum*0.6);
       vec3 asciiCol=mix(vec3(0.55,1.0,0.78),vec3(1.0),lum);
       col=mix(col,asciiCol,glyph*mask*0.0);
       float glowE=energy*energy*(3.0-2.0*energy);
       col+=glowE*vec3(0.022,0.075,0.048);
       gl_FragColor=vec4(col,1.0);
     }`) : null;
  const WAKE_LOC = wakeOn ? {
    field:{aPos:gl.getAttribLocation(wakeFieldProg,"aPos"),
      uField:gl.getUniformLocation(wakeFieldProg,"uField"),
      uDt:gl.getUniformLocation(wakeFieldProg,"uDt"),
      uAsp:gl.getUniformLocation(wakeFieldProg,"uAsp"),
      uSplat:gl.getUniformLocation(wakeFieldProg,"uSplat[0]")},
    comp:{aPos:gl.getAttribLocation(wakeCompProg,"aPos"),
      uScene:gl.getUniformLocation(wakeCompProg,"uScene"),
      uField:gl.getUniformLocation(wakeCompProg,"uField"),
      uRes:gl.getUniformLocation(wakeCompProg,"uRes"),
      uTime:gl.getUniformLocation(wakeCompProg,"uTime")}
  } : null;
  function wakeMakeTex(w,h){
    const t=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    return t;
  }
  function wakeResize(){
    if(!wakeOn) return;
    if(wakeW===canvas.width && wakeH===canvas.height && wakeOK) return;
    wakeW=canvas.width; wakeH=canvas.height;
    fieldW=Math.max(200,Math.min(640,Math.round(wakeW/3)));
    fieldH=Math.max(150,Math.min(480,Math.round(wakeH/3)));
    try{
      if(sceneTex) gl.deleteTexture(sceneTex);
      if(sceneDepth) gl.deleteRenderbuffer(sceneDepth);
      if(sceneFBO) gl.deleteFramebuffer(sceneFBO);
      sceneTex=wakeMakeTex(wakeW,wakeH);
      sceneDepth=gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER,sceneDepth);
      gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,wakeW,wakeH);
      sceneFBO=gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER,sceneFBO);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,sceneTex,0);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,
        gl.RENDERBUFFER,sceneDepth);
      wakeOK=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
      for(let i=0;i<2;i++){
        if(fieldTex[i]) gl.deleteTexture(fieldTex[i]);
        if(fieldFBO[i]) gl.deleteFramebuffer(fieldFBO[i]);
        fieldTex[i]=wakeMakeTex(fieldW,fieldH);
        fieldFBO[i]=gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER,fieldFBO[i]);
        gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,
          gl.TEXTURE_2D,fieldTex[i],0);
        if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)
          wakeOK=false;
        gl.clearColor(0.5,0.5,0,1); gl.clear(gl.COLOR_BUFFER_BIT);
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
      gl.bindTexture(gl.TEXTURE_2D,null);
    }catch(e){ wakeOK=false; gl.bindFramebuffer(gl.FRAMEBUFFER,null); }
    window.__dptWake={enabled:wakeOn,ok:wakeOK,field:[fieldW,fieldH]};
  }
  function wakeSplat(e){
    if(!wakeOn || e.pointerType==="touch") return;
    const now=performance.now();
    const x=e.clientX/Math.max(1,innerWidth);
    const y=1-e.clientY/Math.max(1,innerHeight);
    if(wakeLast){
      const dt=Math.max(4,now-wakeLast.t)/1000;
      let vx=(x-wakeLast.x)/dt, vy=(y-wakeLast.y)/dt;
      const sp=Math.hypot(vx,vy);
      const cap=Math.min(1,2.6/Math.max(sp,0.001));
      vx*=cap; vy*=cap;
      // Kecepatan dihaluskan agar jejak tidak menyentak per event.
      const a=1-Math.exp(-dt*14);
      wakeVel.x+=(vx-wakeVel.x)*a;
      wakeVel.y+=(vy-wakeVel.y)*a;
    }
    wakeTarget={x,y};
    if(!wakeSmooth) wakeSmooth={x,y};
    wakeLast={x,y,t:now};
  }
  function wakeUpdateField(dt){
    if(!wakeOK) return;
    const src=fieldIdx, dst=1-fieldIdx;
    gl.bindFramebuffer(gl.FRAMEBUFFER,fieldFBO[dst]);
    gl.viewport(0,0,fieldW,fieldH);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    gl.useProgram(wakeFieldProg);
    const L=WAKE_LOC.field;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D,fieldTex[src]);
    gl.uniform1i(L.uField,0);
    gl.uniform1f(L.uDt,Math.min(0.05,Math.max(0.001,dt)));
    gl.uniform1f(L.uAsp,fieldW/Math.max(1,fieldH));
    // Posisi jejak mengejar kursor dengan redaman eksponensial
    // per frame dan mengisi segmen di antaranya, jadi gerakan
    // mengalir mulus walau event pointer datang tidak merata.
    if(wakeTarget&&wakeSmooth){
      const k=1-Math.exp(-Math.min(0.05,dt)*20);
      const nx=wakeSmooth.x+(wakeTarget.x-wakeSmooth.x)*k;
      const ny=wakeSmooth.y+(wakeTarget.y-wakeSmooth.y)*k;
      const dist=Math.hypot(nx-wakeSmooth.x,ny-wakeSmooth.y);
      const steps=Math.max(1,Math.min(8,Math.ceil(dist/0.012)));
      if(dist>0.00015){
        for(let s=1;s<=steps;s++){
          wakeSplats.push(wakeSmooth.x+(nx-wakeSmooth.x)*s/steps,
                          wakeSmooth.y+(ny-wakeSmooth.y)*s/steps,
                          wakeVel.x,wakeVel.y);
        }
        while(wakeSplats.length>32) wakeSplats.splice(0,4);
      }
      if(dist<=0.00015){
        wakeSplats.push(nx,ny,wakeVel.x*0.35,wakeVel.y*0.35);
        while(wakeSplats.length>32) wakeSplats.splice(0,4);
      }
      wakeSmooth={x:nx,y:ny};
      const vd=Math.exp(-dt*1.5);
      wakeVel.x*=vd; wakeVel.y*=vd;
    }
    const count=Math.min(8,wakeSplats.length/4);
    const arr=new Float32Array(32);
    arr.set(wakeSplats.slice(0,count*4));
    wakeSplats.length=0;
    gl.uniform4fv(L.uSplat,arr);
    gl.enableVertexAttribArray(L.aPos);
    gl.bindBuffer(gl.ARRAY_BUFFER,bgBuf);
    gl.vertexAttribPointer(L.aPos,2,gl.FLOAT,false,0,0);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.disableVertexAttribArray(L.aPos);
    fieldIdx=dst;
  }
  function wakeComposite(nowS){
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    gl.useProgram(wakeCompProg);
    const L=WAKE_LOC.comp;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D,sceneTex);
    gl.uniform1i(L.uScene,0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D,fieldTex[fieldIdx]);
    gl.uniform1i(L.uField,1);
    gl.uniform2f(L.uRes,canvas.width,canvas.height);
    gl.uniform1f(L.uTime,nowS);
    gl.enableVertexAttribArray(L.aPos);
    gl.bindBuffer(gl.ARRAY_BUFFER,bgBuf);
    gl.vertexAttribPointer(L.aPos,2,gl.FLOAT,false,0,0);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.disableVertexAttribArray(L.aPos);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D,null);
  }

  // Scratch per frame yang dipakai ulang (tanpa alokasi/GC):
  const mvpScratch=new Float32Array(16), perspScratch=new Float32Array(16),
        lookScratch=new Float32Array(16), ducksScratch=new Float32Array(12),
        projScratch=new Float32Array(3);
  const duckCfg=[{r:6.2,c:-0.90,amp:0.55,sp:0.050,ph:0.0},
                 {r:7.4,c:-1.70,amp:0.40,sp:0.040,ph:2.1},
                 {r:5.4,c:-0.25,amp:0.45,sp:0.062,ph:4.2}];
  const stickyEl=stage.querySelector(".hero-sticky");
  let sizeDirty=true, cachedStageW=0, cachedStageH=0, cachedDpr=0;

  let pt = null;          // partikel logo 3D
  const camPos = [0,0.45,3.45];
  /* Interaksi acak logo se-intense Primovia (versi original DPT):
     butiran mengikuti kursor saat diacak, adukan melingkar
     membentuk massa padat berputar, tarikan bebas mengikuti
     bentuk gerakan kursor, lalu mengalir pulang membentuk tD.
     Medan gaya kontinu selama pointer bergerak dekat logo:
     - follow: kecepatan butiran ditarik menyamai kecepatan
       kursor di sekitar jalur (massa ikut terseret);
     - pull: tarikan lembut ke titik kursor (inti lunak, tidak
       kolaps jadi satu titik) mengikuti bentuk gerakan;
     - vortex: adukan melingkar terdeteksi dari kecepatan sudut
       pointer mengelilingi pusat logo -> pusaran mengelilingi
       kursor + pusaran dan tarikan ke pusat logo, massa jadi
       bola padat berputar;
     - spring pulang diperlemah selama diacak agar tarikan jauh
       terasa, displacement dibatasi 62% lebar logo agar tidak
       meledak, lalu mengalir pulang ~1,5-2 detik.
     Hover = intense penuh; drag (orbit jalan bersamaan) = 0,6x
     agar orbit tetap terbaca. Hanya partikel logo yang bereaksi:
     logo tidak tilt, lanskap tidak parallax, elemen lain diam.
     Warna hijau/merah persis sama, oklusi kedalaman tetap. */
  let camRight=[1,0,0], camUp=[0,1,0], camFwd=[0,0,-1], camMvp=null;
  let logoScreen=null; // {x,y,rx,ry} piksel viewport, dari draw()
  const SPRING_K=4.0, SPRING_C=3.9; // ikatan home longgar kunang-kunang: tarikan pulang lembut, bukan pegas/lem
  const stir={x:0,y:0,vx:0,vy:0,angVel:0,lastMove:0,dragging:false,
              intensity:0,active:false,sx:0,sy:0,svx:0,svy:0,env:0,dragK:1,init:false,
              cutEnv:0,cdx:1,cdy:0,cometEnv:0};
  let lastPointer=null;
  function queuePointerImpulse(e){
    if(reduced||!pt||!logoScreen) { lastPointer=null; stir.active=false; return; }
    if(e.target.closest&&e.target.closest("button,a,.main-nav,.panel,.chat-panel")){
      lastPointer=null; stir.active=false; return; }
    const x=e.clientX, y=e.clientY, now=performance.now();
    const mx=x-logoScreen.x, my=y-logoScreen.y;
    const nd=(mx/(logoScreen.rx*1.9))**2+(my/(logoScreen.ry*1.9))**2;
    stir.far=nd>1; // kursor jauh: massa partikel tetap mengejar (comet)
    if(lastPointer&&lastPointer.id===e.pointerId){
      const dt=(now-lastPointer.t)/1000;
      if(dt>0.004&&dt<0.12){
        // kecepatan kursor dihaluskan (EMA) agar medan stabil
        const pa=1-Math.exp(-dt*13);
        stir.vx+=((x-lastPointer.x)/dt-stir.vx)*pa;
        stir.vy+=((y-lastPointer.y)/dt-stir.vy)*pa;
        // kecepatan sudut mengelilingi pusat logo = deteksi adukan
        const a0=Math.atan2(lastPointer.y-logoScreen.y,
                            lastPointer.x-logoScreen.x);
        const a1=Math.atan2(my,mx);
        let da=a1-a0;
        if(da>Math.PI)da-=Math.PI*2; else if(da<-Math.PI)da+=Math.PI*2;
        const rNow=Math.hypot(mx,my);
        if(rNow>logoScreen.rx*0.25){
          const av=14*Math.tanh((da/dt)/14); // soft cap kecepatan sudut
          stir.angVel+=(av-stir.angVel)*(1-Math.exp(-dt*9));
        }
        stir.lastMove=now; stir.active=true;
        stir.dragging=!!e.buttons; // drag orbit: stir 0,6x
        requestTick();
      }
    }
    stir.x=x; stir.y=y;
    if(!stir.init){ stir.sx=x; stir.sy=y; stir.init=true; }
    lastPointer={id:e.pointerId,x,y,t:now};
  }
  /* Medan gaya aduk kontinu, dihitung di ruang dunia (tanpa
     proyeksi per butiran): titik kursor dipetakan ke bidang logo
     lewat basis kamera, jadi loop 27 ribu butiran tetap ringan
     dan hanya jalan selama pointer aktif dekat logo. */
  function applyStirField(dt,now){
    stir.intensity=0;
    if(!pt||!logoScreen||(!stir.active&&stir.env<0.004)) return;
    // Pointer dihaluskan eksponensial: posisi/kecepatan medan
    // mengejar kursor seperti air, bukan menempel kasar per event.
    stir.sx=dampF(stir.sx,stir.x,11,dt); stir.sy=dampF(stir.sy,stir.y,11,dt);
    stir.svx=dampF(stir.svx,stir.vx,6.5,dt); stir.svy=dampF(stir.svy,stir.vy,6.5,dt);
    stir.dragK=dampF(stir.dragK,stir.dragging?0.6:1,6,dt);
    const idle=now-stir.lastMove>45;
    if(idle){ // kursor berhenti: inersia meluruh pelan, bukan mati mendadak
      const decay=Math.exp(-dt*2.6);
      stir.vx*=decay; stir.vy*=decay; stir.angVel*=decay;
    }
    const speed=Math.hypot(stir.svx,stir.svy);
    const speedNorm=Math.tanh(Math.max(0,speed-40)/650);
    const stirNormS=Math.tanh(stir.angVel/5); // bertanda: arah pusaran kontinu
    const stirNorm=Math.abs(stirNormS);
    const envTarget=0; // logo tidak mengikuti/mengaduk kursor atas permintaan Arief
    stir.env=dampF(stir.env,envTarget,envTarget>stir.env?5:2.4,dt);
    const cometTarget=0; // massa kedua pengikut kursor dihapus atas permintaan Arief
    stir.cometEnv=dampF(stir.cometEnv,cometTarget,
                        cometTarget>stir.cometEnv?2.1:1.15,dt);
    if(stir.env<0.004&&stir.cometEnv<0.004){ stir.active=false; return; }
    const dragK=stir.dragK;
    const intensity=stir.env*dragK;
    stir.intensity=intensity;
    // Irisan: sapuan cepat membelah massa sepanjang jalur sapuan.
    const cutTarget=idle?0:Math.tanh(Math.max(0,speed-320)/650);
    stir.cutEnv=dampF(stir.cutEnv,cutTarget,cutTarget>stir.cutEnv?10:2.8,dt);
    if(speed>120){ stir.cdx=dampF(stir.cdx,stir.svx/speed,10,dt);
      stir.cdy=dampF(stir.cdy,stir.svy/speed,10,dt);
      const cm=Math.hypot(stir.cdx,stir.cdy)||1;
      stir.cdx/=cm; stir.cdy/=cm; }
    const w=LOGO.w, pxPerWorld=Math.max(1,logoScreen.rx/(w/2));
    const offX=(stir.sx-logoScreen.x)/pxPerWorld;
    const offY=-(stir.sy-logoScreen.y)/pxPerWorld;
    const px=LOGO.x+camRight[0]*offX+camUp[0]*offY;
    const py=LOGO.y+camRight[1]*offX+camUp[1]*offY;
    const pz=LOGO.z+camRight[2]*offX+camUp[2]*offY;
    const pvx=(camRight[0]*stir.svx-camUp[0]*stir.svy)/pxPerWorld;
    const pvy=(camRight[1]*stir.svx-camUp[1]*stir.svy)/pxPerWorld;
    const pvz=(camRight[2]*stir.svx-camUp[2]*stir.svy)/pxPerWorld;
    const R=0.58*w, R2=R*R, Rc=0.75*w;
    const pos=pt.pos, vel=pt.vel, org=pt.org;
    const followK=4.6*stir.env*dragK;
    const pullK=1.5*w*(0.35+0.65*stir.env)*dragK*stir.env;
    const vortexK=4.2*w*stirNormS*dragK*stir.env;
    const centerVortexK=2.2*w*stirNormS*dragK*stir.env;
    const centerPullK=1.6*w*stirNorm*dragK*stir.env;
    const accelMax=18*w, velMax=3.6*w;
    // Basis iris di ruang dunia: arah sapuan + normalnya.
    const cutK=stir.cutEnv*dragK;
    const dwx=camRight[0]*stir.cdx-camUp[0]*stir.cdy,
          dwy=camRight[1]*stir.cdx-camUp[1]*stir.cdy,
          dwz=camRight[2]*stir.cdx-camUp[2]*stir.cdy;
    const nwx=camRight[0]*(-stir.cdy)-camUp[0]*stir.cdx,
          nwy=camRight[1]*(-stir.cdy)-camUp[1]*stir.cdx,
          nwz=camRight[2]*(-stir.cdy)-camUp[2]*stir.cdx;
    for(let i=0;i<pt.n;i++){
      const j=i*3;
      const vary=0.35+0.85*org[i*8+7]; // inti ikut, tepi paling bebas
      let ax=0, ay=0, az=0;
      const rx=pos[j]-px, ry=pos[j+1]-py, rz=pos[j+2]-pz;
      const d2=rx*rx+ry*ry+rz*rz;
      if(stir.cometEnv>0.01 && ((org[i*8]*0.371)%1)>0.60){
        // Comet: sebagian massa mengejar kursor ke mana pun ia
        // pergi, membentuk ekor memanjang; sisanya menjaga glyph.
        const ox=Math.sin(org[i*8])*0.20*w, oy=Math.cos(org[i*8+1])*0.15*w;
        const tx=px+camRight[0]*ox+camUp[0]*oy;
        const ty=py+camRight[1]*ox+camUp[1]*oy;
        const tz=pz+camRight[2]*ox+camUp[2]*oy;
        const ck=3.1*stir.cometEnv*dragK;
        ax+=(tx-pos[j])*ck+(pvx-vel[j])*2.6*stir.cometEnv;
        ay+=(ty-pos[j+1])*ck+(pvy-vel[j+1])*2.6*stir.cometEnv;
        az+=(tz-pos[j+2])*ck+(pvz-vel[j+2])*2.6*stir.cometEnv;
      }
      if(d2<R2){
        const fall0=1-d2/R2, fall=fall0*fall0;
        const d=Math.sqrt(d2)||1e-6, inv=1/d;
        // follow: massa terseret menyamai kecepatan kursor
        const fk=followK*fall*vary;
        ax+=(pvx*0.92-vel[j])*fk;
        ay+=(pvy*0.92-vel[j+1])*fk;
        az+=(pvz*0.92-vel[j+2])*fk;
        // pull: tarikan ke kursor, inti lunak anti-kolaps
        const pull=pullK*fall*vary*(d/(d+0.18*w))*inv;
        ax-=rx*pull; ay-=ry*pull; az-=rz*pull;
        // hamburan fisika: ledakan radial dari sapuan kursor +
        // turbulensi per butiran, massa benar-benar terhambur
        const burst=9.5*w*intensity*fall*vary*inv;
        ax+=rx*burst; ay+=ry*burst; az+=rz*burst;
        // arah hamburan mengikuti gerakan kursor: butiran
        // terlempar searah sapuan + menyebar tegak lurus jalur
        const dirK=5.5*intensity*fall*vary;
        ax+=pvx*dirK; ay+=pvy*dirK; az+=pvz*dirK;
        const sideK=3.5*w*intensity*fall*vary*Math.tanh((rx*nwx+ry*nwy+rz*nwz)/(0.08*w));
        ax+=nwx*sideK; ay+=nwy*sideK; az+=nwz*sideK;
        const tb=3.4*w*intensity*fall*vary, ph=org[i*8];
        ax+=Math.sin(ph*7.1+now*0.011)*tb;
        ay+=Math.cos(ph*5.3+now*0.009)*tb*0.8;
        az+=Math.sin(ph*6.7-now*0.010)*tb*0.6;
        // vortex mengelilingi kursor: tangensial = fwd x r
        const vk=vortexK*fall*vary*inv;
        ax+=(camFwd[1]*rz-camFwd[2]*ry)*vk;
        ay+=(camFwd[2]*rx-camFwd[0]*rz)*vk;
        az+=(camFwd[0]*ry-camFwd[1]*rx)*vk;
        // goyangan kedalaman kecil agar sebaran terasa 3D empuk
        const dk=0.5*w*intensity*fall*Math.sin(org[i*8+1]*2.3);
        ax+=camFwd[0]*dk; ay+=camFwd[1]*dk; az+=camFwd[2]*dk;
      }
      if(cutK>0.004){
        // Terpotong terpisah: jarak bertanda ke garis iris;
        // dua sisi didorong berlawanan (kecepatan target normal
        // ±0,85 lebar/detik) membuka celah bersih sepanjang
        // jalur, plus shear berlawanan sepanjang iris. Potongan
        // tetap mengikuti kursor lewat follow di atas; didiamkan
        // envelope iris meluruh dan spring menyatukan lagi.
        const sd=rx*nwx+ry*nwy+rz*nwz;
        const along=rx*dwx+ry*dwy+rz*dwz;
        const band=Math.exp(-((sd/(0.26*w))**2));
        const af=Math.max(0,1-(along/(0.8*w))**2);
        const cf=cutK*band*af*af*vary;
        if(cf>0.002){
          const sgn=Math.tanh(sd/(0.03*w));
          const vn=vel[j]*nwx+vel[j+1]*nwy+vel[j+2]*nwz;
          const rate=6.5*cf;
          ax+=(nwx*sgn*0.85*w-vn*nwx)*rate;
          ay+=(nwy*sgn*0.85*w-vn*nwy)*rate;
          az+=(nwz*sgn*0.85*w-vn*nwz)*rate;
          const vt=vel[j]*dwx+vel[j+1]*dwy+vel[j+2]*dwz;
          const shear=Math.tanh(sd/(0.10*w))*0.35*w;
          ax+=(dwx*shear-vt*dwx)*rate*0.7;
          ay+=(dwy*shear-vt*dwy)*rate*0.7;
          az+=(dwz*shear-vt*dwz)*rate*0.7;
        }
      }
      if(stirNorm>0.004){
        // adukan: pusaran + tarikan ke pusat logo = bola berputar
        const cx=pos[j]-LOGO.x, cy=pos[j+1]-LOGO.y, cz=pos[j+2]-LOGO.z;
        const dc=Math.hypot(cx,cy,cz)||1e-6;
        if(dc<Rc){
          const f0=1-(dc/Rc)*(dc/Rc), fallc=f0*f0, invc=1/dc;
          const vk=centerVortexK*fallc*vary*invc;
          ax+=(camFwd[1]*cz-camFwd[2]*cy)*vk;
          ay+=(camFwd[2]*cx-camFwd[0]*cz)*vk;
          az+=(camFwd[0]*cy-camFwd[1]*cx)*vk;
          const inw=centerPullK*fallc*vary*(dc/(dc+0.15*w))*invc;
          ax-=cx*inw; ay-=cy*inw; az-=cz*inw;
          // Adukan memecah jadi gumpalan kuadran terpisah:
          // kuadran home didorong keluar searah diagonalnya
          // (basis kamera), celah silang terbuka di tengah.
          const qx=Math.tanh(pt.local[j]/0.06),
                qy=Math.tanh(pt.local[j+1]/0.06);
          const qm=Math.hypot(qx,qy)||1;
          const tx=(camRight[0]*qx+camUp[0]*qy)/qm*0.38*w*stirNorm;
          const ty=(camRight[1]*qx+camUp[1]*qy)/qm*0.38*w*stirNorm;
          const tz=(camRight[2]*qx+camUp[2]*qy)/qm*0.38*w*stirNorm;
          const crate=3.5*stirNorm*dragK*fallc*vary*0.35;
          ax+=(tx-vel[j])*crate; ay+=(ty-vel[j+1])*crate;
          az+=(tz-vel[j+2])*crate;
        }
      }
      if(ax||ay||az){
        const am=Math.hypot(ax,ay,az);
        if(am>0){ const k=softCap(am,accelMax)/am; ax*=k; ay*=k; az*=k; }
        vel[j]+=ax*dt; vel[j+1]+=ay*dt; vel[j+2]+=az*dt;
        const vm=Math.hypot(vel[j],vel[j+1],vel[j+2]);
        if(vm>0){ const k=softCap(vm,velMax)/vm;
          vel[j]*=k; vel[j+1]*=k; vel[j+2]*=k; }
      }
    }
  }
  window.__dptStir={get intensity(){return stir.intensity;},
    get active(){return stir.active;},
    get cut(){return stir.cutEnv;},
    params:{followK:4.6,pullK:1.5,vortexK:2.6,centerVortexK:2.2,
      centerPullK:1.6,radiusW:0.58,dispCapW:0.95,velCapW:3.6,
      springK:SPRING_K,springC:SPRING_C,dragFactor:0.6}};

  /* ===== Pola take kamera profesional (shot design objek spesial) =====
     Orbit bukan lingkaran robotik beradius tetap, tapi satu take
     sinematik yang dikoreografikan terhadap sudut (phase 0=depan,
     .25=samping, .5=belakang, .75=samping lain):
     - ARC REVEAL + DOLLY: push-in dekat saat depan (hero shot logo),
       pull-out menjauh saat belakang (reveal lanskap danau/bukit),
       jarak menengah saat profil samping.
     - CRANE: kamera rendah heroik di depan, naik halus melewati
       samping, tertinggi di belakang untuk reveal, turun lagi pulang.
     - LENSA: FOV sedikit lebih panjang/rapat di depan (kompresi
       hero), sedikit lebih lebar di belakang (ruang lanskap).
     - RULE OF THIRDS: logo tidak dead-center; posisinya di layar
       bergeser halus kanan (depan) -> tengah (samping) -> kiri
       (belakang) lewat offset titik pandang, headroom di atas logo
       dijaga untuk header/sambutan.
     Semua kurva harmonik periodik (turunan kontinu di semua sudut,
     termasuk sambungan 360->0), jadi tidak ada patahan gerakan.
     Kecepatan sudutnya sendiri diatur servo jerk-limited di tick():
     akselerasi/deselerasi ease-in-out seperti operator kamera,
     bukan start/stop linear. Banking horizon hanya muncul mengikuti
     kecepatan putar dan kembali level saat berhenti. */
  let orbitVel = 0, orbitAcc = 0;        // putaran/detik, putaran/detik^2
  let bank = 0;                          // roll horizon aktual (rad)
  const shotScratch={radius:0,height:0,fov:0,logoX:0,logoY:0.246};
  function shotAt(phase,out){
    const a=phase*Math.PI*2, c=Math.cos(a), s=Math.sin(a);
    const shot=out||shotScratch;
    shot.radius=4.12-0.72*c+0.13*s-0.08*Math.cos(2*a);
    shot.height=0.97-0.58*c+0.14*s+0.05*Math.sin(2*a+0.6);
    shot.fov=0.97-0.07*c+0.02*s;
    shot.logoX=0.236*c+0.06*s;
    shot.logoY=0.246;
    return shot;
  }
  window.__dptCameraPro={shotAt:(phase)=>({...shotAt(phase,{})}),
    pattern:"arc-reveal+dolly+foreground-depth+crane+lens+golden-ratio, long jerk-limited servo",
    maxDegPerSec:0.05*360, dragMaxDegPerSec:0.085*360,
    maxAccDegPerSec2:0.10*360, dragMaxAccDegPerSec2:0.17*360,
    maxJerkDegPerSec3:0.34*360,
    bankMaxDeg:0.022*180/Math.PI,
    golden:{frontLogoXPct:61.8,backLogoXPct:38.2,logoCenterYPct:38.2,
            frontWidthPct:23.6,phoneWidthPct:38.2}};

  /* ===== enam bab tulisan, orbit linear 0-300 derajat =====
     6 bab x 60 derajat, pusat bab 0/60/120/180/240/300,
     batas 30/90/150/210/270, mentok di kedua ujung.
     Diagnosis bab 3/6 terasa muncul sebentar lalu pindah:
     versi lama menentukan sisi dari tanda logoX, yang berubah
     di ~104 dan ~284 derajat — tepat di dalam jendela tampil
     bab 3 (pusat 120) dan bab 6 (pusat 300) — plus fade dip
     saat logo dekat tengah. Akibatnya teks berpindah sisi dan
     meredup di tengah bab. Perbaikan: sisi tiap bab tetap
     selama bab tampil (kiri,kiri,kanan,kanan,kanan,kiri),
     perpindahan sisi hanya di batas 90/270 derajat, yaitu
     tengah jeda bersih saat semua teks opacity 0. Tidak ada
     fade dip lagi. Transisi sequential tanpa tumpukan. */
  const PART_COUNT=6, PART_DEG=360/PART_COUNT;
  const partIntro=document.getElementById("sceneIntro");
  const partEls=partIntro?[...partIntro.querySelectorAll(".scene-part")]:[];
  const smooth01=(a,b,x)=>{ const t=Math.max(0,Math.min(1,(x-a)/(b-a)));
    return t*t*(3-2*t); };
  // Quintic (smootherstep): turunan nol di kedua ujung, rasa
  // ease editorial panjang seperti scrub title sequence video.
  const smoother01=(a,b,x)=>{ const t=Math.max(0,Math.min(1,(x-a)/(b-a)));
    return t*t*t*(t*(t*6-15)+10); };
  let partDominant=-1, partSideRight=false;
  let lastOrbitInputAt=0; // untuk dwell/magnetic settle sesudah input berhenti
  /* Orbit LINEAR terbatas: pusat bab 1 (0 derajat) sampai pusat
     bab 6 Konsultasi (300 derajat). Sesudah bab 6 mentok, tidak wrap balik
     ke part 1 karena di ujung itu nanti ada scene transisi singkat
     ke dashboard berikutnya. Semua input (roda/seret/panah/
     panah) di-clamp ke rentang ini; mundur menyusuri part
     sebelumnya tetap bebas. */
  const ORBIT_MIN=0, ORBIT_MAX=(PART_COUNT-1)/PART_COUNT; // 0 .. 5/6 putaran (300 derajat)
  const clampOrbitTarget=t=>Math.max(ORBIT_MIN,Math.min(ORBIT_MAX,t));
  /* Hook ujung scene untuk transisi dashboard berikutnya (belum
     dibuat sekarang): callback + CustomEvent "dpt:scene-end"
     dipanggil sekali tiap tiba di ujung bab 6 Konsultasi, dan dipersenjatai
     ulang sesudah kamera mundur >2 derajat dari ujung. */
  const sceneEndCallbacks=new Set();
  let sceneEndArmed=true, sceneEndReached=false;
  function onSceneEnd(fn){ sceneEndCallbacks.add(fn);
    return ()=>sceneEndCallbacks.delete(fn); }
  function updateSceneEnd(phase){
    const atEnd=phase>=ORBIT_MAX-0.0004;
    if(atEnd&&sceneEndArmed){
      sceneEndArmed=false; sceneEndReached=true;
      if(partIntro) partIntro.dataset.sceneEnd="true";
      document.body.dataset.sceneEnd="true";
      const detail={part:PART_COUNT,phase:ORBIT_MAX,deg:300};
      sceneEndCallbacks.forEach(fn=>{ try{fn(detail);}catch(_){} });
      window.dispatchEvent(new CustomEvent("dpt:scene-end",{detail}));
    }else if(phase<ORBIT_MAX-2/360){
      sceneEndArmed=true; sceneEndReached=false;
      if(partIntro) delete partIntro.dataset.sceneEnd;
      delete document.body.dataset.sceneEnd;
    }
    return atEnd;
  }
  /* Bobot kontainer part = amplop visibilitas sequential:
     penuh hanya selama bab ini satu-satunya yang tampil
     (-28..+28 derajat dari pusat), nol di luar itu. Bab lama
     sudah opacity 0 sebelum bab baru mulai timbul, dengan
     jeda bersih 4 derajat di batas part; tidak ada dua bab
     terlihat bersamaan di sudut mana pun. */
  function partWeight(off){
    return smoother01(-28.5,-28,off)*(1-smoother01(28,28.5,off));
  }
  const partWeightsScratch=new Float32Array(PART_COUNT);
  function partWeights(deg,out){
    const w=out||partWeightsScratch;
    for(let i=0;i<PART_COUNT;i++){
      let off=deg-i*PART_DEG; off=((off+540)%360)-180;
      w[i]=partWeight(off);
    }
    return w;
  }
  /* Reveal per elemen di-scrub sudut kamera, sequential
     tanpa tumpukan: hold penuh -18..+18 derajat di sekitar
     pusat bab (36 dari 60 derajat). Keluar urutan terbalik
     (elemen terakhir duluan) mulai +18 dan tuntas opacity 0 di +28;
     jeda bersih 4 derajat (28..32 relatif bab lama); bab
     baru baru timbul per baris mulai -28 dari pusatnya dan
     penuh di -18. Jadi di batas bab tidak ada judul/list dua
     bab terlihat bersamaan, dan reverse berjalan persis
     sebaliknya karena semua fungsi murni dari sudut. */
  function revealState(off,i,count){
    const f=count>1?i/(count-1):0;
    const enter=smoother01(-28+f*4,-22+f*4,off);
    const exit=1-smoother01(18+(1-f)*4,24+(1-f)*4,off);
    return {enter,exit,p:Math.min(enter,exit)};
  }
  function revealProgress(off,i,count){ return revealState(off,i,count).p; }
  /* Dwell magnetik kuat: input berhenti >450ms, tidak drag,
     target dekat kamera, dan berhenti dalam 24 derajat dari
     pusat bab -> target ditarik ke pusat (maks ~10 derajat/
     detik) agar bab menetap opacity penuh lama. Berhenti
     tepat di batas bab (30 derajat dari pusat) tidak ditarik;
     input baru membatalkan/menunda settle. */
  function magneticSettleTarget(tgt,cur,dt,idleMs,dragging){
    if(dragging||idleMs<450||Math.abs(tgt-cur)>0.05) return tgt;
    const center=Math.round(tgt*PART_COUNT)/PART_COUNT;
    const dist=center-tgt;
    if(Math.abs(dist)<=0.00035||Math.abs(dist)>24/360) return tgt;
    const raw=dist*(1-Math.exp(-dt*2.2));
    const cap=0.0278*dt; // ~10 derajat/detik, soft cap tanh
    return tgt+softCap(raw,cap);
  }
  // Elemen reveal tiap part di-cache sekali: baris judul,
  // lead/stats, tiap item list. Count-up di-cache terpisah.
  const partReveal=partEls.map(el=>[...el.querySelectorAll(
    ".scene-line-inner,.scene-intro-lead,"+
    ".scene-intro-stats,.scene-intro-services li")]);
  const partCounts=partEls.map(el=>[...el.querySelectorAll("[data-count]")]
    .map(n=>({n,target:+n.dataset.count,
      prefix:n.dataset.prefix||"",suffix:n.dataset.suffix||"",shown:null})));
  const partWasVisible=partEls.map(()=>false);
  // Sisi menetap tiap bab: 1 kiri,2 kiri,3 kanan,4 kanan,5 kanan,6 kiri.
  const PART_SIDES=[0,0,1,1,1,0];
  function partSideForDeg(deg){
    const i=Math.max(0,Math.min(PART_COUNT-1,Math.floor((deg+PART_DEG/2)/PART_DEG)));
    return PART_SIDES[i];
  }
  let lastPartsPhase=null, lastPartsPanelOpen=null;
  function updateParts(phase){
    if(!partIntro||!partEls.length) return;
    const panelOpen=document.body.classList.contains("panel-open");
    // Teks bab tersembunyi saat panel terbuka: lewati tulis DOM
    // per frame, paksa satu update penuh saat panel tertutup lagi.
    // Fase yang tidak berubah juga tidak perlu ditulis ulang.
    if(panelOpen){ updateSceneEnd(phase); lastPartsPanelOpen=true; return; }
    if(lastPartsPhase!==null && Math.abs(phase-lastPartsPhase)<1e-7 &&
       lastPartsPanelOpen===false) return;
    lastPartsPhase=phase; lastPartsPanelOpen=false;
    const deg=(((phase%1)+1)%1)*360;
    updateSceneEnd(phase);
    const w=partWeights(deg);
    const dom=Math.max(0,Math.min(PART_COUNT-1,Math.round(deg/PART_DEG)));
    for(let i=0;i<PART_COUNT;i++){
      const el=partEls[i];
      let off=deg-i*PART_DEG; off=((off+540)%360)-180;
      const visible=w[i]>0.001;
      if(visible||partWasVisible[i]||dom===i){
        el.style.opacity=w[i];
        el.style.transform="scale("+(0.996+0.004*w[i])+")";
        el.style.visibility=visible?"visible":"hidden";
        el.classList.toggle("is-active",i===dom&&w[i]>0.6);
      }
      if(visible||partWasVisible[i]){
        const items=partReveal[i], n=items.length;
        for(let j=0;j<n;j++){
          const item=items[j];
          let enter=1, exit=1, p=1;
          if(!reduced){
            const f=n>1?j/(n-1):0;
            enter=smoother01(-28+f*4,-22+f*4,off);
            exit=1-smoother01(18+(1-f)*4,24+(1-f)*4,off);
            p=enter<exit?enter:exit;
          }
          item.style.setProperty("--rv",p);
          item.style.setProperty("--rv-x",
            ((1-enter)*12-(1-exit)*16)+"px");
          item.style.setProperty("--rv-y",
            ((1-enter)*20-(1-exit)*26)+"px");
          item.style.setProperty("--rv-skew",
            ((1-enter)*-1.6+(1-exit)*1.2)+"deg");
        }
        const counts=partCounts[i];
        for(let j=0;j<counts.length;j++){
          const c=counts[j];
          const p=reduced?1:revealProgress(off,Math.max(0,n-2),n);
          const val=Math.round(c.target*(1-Math.pow(1-p,3)));
          if(val!==c.shown){ c.shown=val;
            c.n.textContent=c.prefix+val+c.suffix; }
        }
      }
      partWasVisible[i]=visible;
    }
    if(dom!==partDominant){
      partDominant=dom;
      for(let i=0;i<PART_COUNT;i++){
        partEls[i].setAttribute("aria-hidden",i===dom?"false":"true");
        if("inert" in partEls[i]) partEls[i].inert=i!==dom;
      }
      partIntro.dataset.part=String(dom+1);
    }
    const shift=partSideForDeg(deg);
    if(shift!==updateParts._shift){
      updateParts._shift=shift;
      partIntro.style.setProperty("--part-shift",String(shift));
      partIntro.style.setProperty("--part-fade","1");
      partSideRight=shift===1;
      partIntro.classList.toggle("is-right",partSideRight);
    }
  }
  function goPart(i){
    const dest=clampOrbitTarget(i/PART_COUNT); // linear, tanpa wrap-around
    lastOrbitInputAt=performance.now();
    if(reduced){ current=target=dest; updateParts(current); if(glReady) draw(); return; }
    target=dest; requestTick();
  }
  window.__dptParts={count:PART_COUNT,partDeg:PART_DEG,weights:(deg)=>[...partWeights(deg,new Float32Array(PART_COUNT))],
    weight:partWeight,revealProgress,magneticSettleTarget,
    settle:{idleMs:450,radiusDeg:24,maxDegPerSec:0.0278*360},
    textTiming:{enterDeg:[-28,-18],holdDeg:[-18,18],exitDeg:[18,28],
      cleanGapDeg:4,sequential:true,overlap:false,sideSwitchDeg:[90,270],
      pattern:"fixed side per chapter; switch only in clean gap at opacity 0"},
    sides:PART_SIDES,sideForDeg:partSideForDeg,
    ranges:[[0,30],[30,90],[90,150],[150,210],[210,270],[270,300]],
    bounds:{min:ORBIT_MIN,max:ORBIT_MAX,minDeg:0,maxDeg:300,linear:true,wrap:false},
    clampOrbitTarget,onSceneEnd,
    get sceneEndReached(){return sceneEndReached;},
    goPart,update:updateParts};

  function buildParticles(img,asset){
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
    let bw=x1-x0+1, bh=y1-y0+1; if(asset){bw=asset.bw;bh=asset.bh;x0=0;y0=0;}
    LOGO.ratio=(bh/bw)*(LOGO_TALL_Y/LOGO_SLIM_X); fitLogo();
    const grid = phoneLike() ? 3 : 2;
    const layers=[-0.07,0,0.07]; // aset partikel terpisah: 3 lapis, titik lebih besar fluffy // ekstrusi: sisi samping terbaca
    const home=[], local=[], col=[], dot=[], phase=[], org=[];
    let greenCount=0, redCount=0;
    // Koordinat lokal ramping: x*0,84, y*1,10. Skala fit diterapkan
    // seragam ke x/y/z tiap frame, jadi resize tidak perlu rebuild.
    const hgt = LOGO_BASE_W*bh/bw;
    const hash=(a,b,c)=>{ const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;
      return s-Math.floor(s); };
    // Dua hue murni terpisah; kecerahan per titik bervariasi dalam
    // hue-nya sendiri, tidak pernah tercampur jadi cokelat.
    const GREEN=[0.12,0.82,0.42], RED=[0.96,0.20,0.18];
    const stepX=LOGO_BASE_W*LOGO_SLIM_X/(bw/grid), stepY=hgt*LOGO_TALL_Y/(bh/grid);
    const samples=asset?asset.pts:null;
    const total=samples?samples.length:0;
    for(let si=0;si<(samples?total:1);si++){
     for(let y=samples?0:y0;y<=(samples?0:y1);y+=grid) for(let x=samples?0:x0;x<=(samples?0:x1);x+=grid){
      let red,edge=false;
      if(samples){ const s=samples[si]; x=s[0]; y=s[1]; red=!!(s[2]&1); edge=!!(s[2]&2); }
      else{
      const i=(y*sw+x)*4; if(data[i+3]<=165) continue;
      const green=data[i+1]>data[i]+18; red=data[i]>data[i+1]+45;
      if(green===red) continue;
      }
      if(red) redCount+=layers.length; else greenCount+=layers.length;
      const lx0=((x-x0)/bw-.5)*LOGO_BASE_W*LOGO_SLIM_X;
      const ly0=(.5-(y-y0)/bh)*hgt*LOGO_TALL_Y;
      // Tepi glyph (tetangga kosong/beda warna) lebih bebas;
      // inti stabil agar tD tetap terbaca.
      if(!samples) for(const [dx,dy] of [[grid,0],[-grid,0],[0,grid],[0,-grid]]){
        const nx=x+dx, ny=y+dy;
        if(nx<x0||ny<y0||nx>x1||ny>y1){ edge=true; break; }
        const ni=(ny*sw+nx)*4;
        if(data[ni+3]<=165 || (data[ni+1]>data[ni]+18)!==green){ edge=true; break; }
      }
      const freedom=edge?1.0:0.38;
      layers.forEach((lz,li)=>{
        const h1=hash(x,y,li), h2=hash(y,x,li+9), h3=hash(x+31,y+7,li+3);
        // jitter mikro memecah grid teratur: tepi glyph bergerigi debu
        const lx=lx0+(h1-.5)*stepX*0.85, ly=ly0+(h2-.5)*stepY*0.85;
        home.push(LOGO.x+lx*LOGO.scale,LOGO.y+ly*LOGO.scale,LOGO.z+lz*LOGO.scale);
        local.push(lx,ly,lz);
        const depth=1-Math.abs(li-1); // 0 lapis luar, 1 tengah
        const c=red?RED:GREEN;
        // lapis luar sedikit lebih terang, tengah lebih teduh:
        // volume ekstrusi terbaca, bukan slab datar
        const bright=(0.74+0.38*h3)*(1.06-0.20*depth);
        col.push(c[0]*bright,c[1]*bright,c[2]*bright);
        // titik jauh lebih kecil dari jarak antar titik: ada celah.
        // Tepi sedikit lebih besar & lembut (berbulu empuk), inti pekat.
        // butiran bean bag: bulat kecil berdesakan, tepi sedikit
        // lebih besar agar massa granular terbaca; warna persis sama
        dot.push((0.55+0.45*h1+0.08*depth)*(edge?1.18:1),
                 0.62+0.34*h2);
        phase.push(h1*6.283);
        // Parameter organik per titik (stride 8): fase1, fase2,
        // frekuensi dasar, amplitudo drift (tepi bebas, inti stabil),
        // amplitudo loncatan/embara, frekuensi loncatan,
        // arah loncatan, kebebasan tepi/inti.
        // ±75% butiran berhak berloncatan bergantian: tier kuat
        // (±8%, embara jauh), sedang (±22%), ringan (±45%);
        // inti diredam (0,45+0,55*freedom) agar tD tetap terbaca.
        const hopTier=h3>0.92?0.125+0.095*h1
          :h3>0.70?0.072+0.052*h1
          :h3>0.25?0.036+0.044*h1:0.014+0.020*h1;
        org.push(h1*6.283,h2*6.283,0.38+0.72*h2,
                 (0.036+0.052*h1)*(0.55+0.45*freedom),
                 hopTier*(0.60+0.40*freedom),0.13+0.20*h2,
                 h2*Math.PI*2,freedom);
      });
     }
    }
    const n=home.length/3;
    pt={ n, home:new Float32Array(home),
         local:new Float32Array(local), phase:new Float32Array(phase),
         org:new Float32Array(org),
         pos:new Float32Array(home),
         disp:new Float32Array(n*3), vel:new Float32Array(n*3),
         glow:new Float32Array(n),
         col:new Float32Array(col),
         dot:new Float32Array(dot),
         posBuf:gl.createBuffer(), colBuf:gl.createBuffer(),
         dotBuf:gl.createBuffer(), phaseBuf:gl.createBuffer(),
         glowBuf:gl.createBuffer() };
    // Bukti terukur untuk verifikasi: hanya 2 warna, 0 campuran.
    window.__dptLogoParticles={n,green:greenCount,red:redCount,mixed:0,
      uniqueColors:2,ratio:LOGO.ratio,width:LOGO.w,height:LOGO.h,
      widthFrac:LOGO.widthFrac,centerY:LOGO.y,bottom:LOGO.bottom,
      groundY:LOGO_GROUND_Y,airGap:LOGO.gap,floating:true};
    gl.bindBuffer(gl.ARRAY_BUFFER,pt.posBuf);
    gl.bufferData(gl.ARRAY_BUFFER,pt.pos,gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER,pt.colBuf);
    gl.bufferData(gl.ARRAY_BUFFER,pt.col,gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER,pt.dotBuf);
    gl.bufferData(gl.ARRAY_BUFFER,pt.dot,gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER,pt.phaseBuf);
    gl.bufferData(gl.ARRAY_BUFFER,pt.phase,gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER,pt.glowBuf);
    gl.bufferData(gl.ARRAY_BUFFER,pt.glow,gl.DYNAMIC_DRAW);
  }

  function resize(force){
    // Ukuran hanya dibaca ulang saat benar berubah (resize/rotasi/
    // skala adaptif): getBoundingClientRect tiap frame memaksa
    // layout browser di tengah animasi.
    if(!force && !sizeDirty &&
       cachedStageW===innerWidth && cachedStageH===innerHeight &&
       cachedDpr===(devicePixelRatio||1)) return;
    sizeDirty=false;
    fitLogo();
    if(pt && reduced){
      for(let i=0;i<pt.n;i++){ const j=i*3;
        pt.pos[j]=LOGO.x+pt.local[j]*LOGO.scale;
        pt.pos[j+1]=LOGO.y+pt.local[j+1]*LOGO.scale;
        pt.pos[j+2]=LOGO.z+pt.local[j+2]*LOGO.scale; }
    }
    const r=stickyEl.getBoundingClientRect();
    cachedStageW=innerWidth; cachedStageH=innerHeight;
    cachedDpr=devicePixelRatio||1;
    const dpr=Math.min(phoneLike()?1.15:1.25,devicePixelRatio||1)*renderScale;
    const w=Math.max(2,Math.round(r.width*dpr)), h=Math.max(2,Math.round(innerHeight*dpr));
    if(canvas.width!==w||canvas.height!==h){ canvas.width=w; canvas.height=h; }
    gl.viewport(0,0,canvas.width,canvas.height);
    wakeResize();
  }

  /* Debu logo hidup mandiri: napas, melayang di udara, aliran
     halus, dan lompatan per titik. Logo tegak di titik golden-nya
     di atas tanjung, tidak menempel tanah; sapuan pointer dekat
     logo mengacak butirannya (spring memulangkan), tetapi tidak
     mengubah orientasi logo maupun posisi kamera/lanskap.
     Orbit hanya dari drag, roda mouse, panah keyboard. */
  function stepParticles(now,dt=1/60){
    if(!pt || reduced) return;
    // Fisika substep tetap ~120Hz: frame drop tidak membuat
    // lompatan integrasi; medan+spring dipecah langkah kecil.
    const sub=Math.max(1,Math.min(3,Math.ceil(dt/(1/90)))), h=dt/sub;
    for(let sIdx=0;sIdx<sub;sIdx++){
      applyStirField(h,now);
      if(pt.dispActive||stir.intensity>0){
        pt.dispActive=true;
        const springK=SPRING_K*(1-0.88*Math.max(stir.intensity,stir.cometEnv*0.92));
        const disp=pt.disp, vel=pt.vel,
              dmax=LOGO.w*(0.95+3.4*stir.cometEnv),
              dsoft=LOGO.w*(0.65+2.7*stir.cometEnv);
        let any=false;
        for(let i=0;i<pt.n;i++){ const j=i*3;
          if(!(disp[j]||disp[j+1]||disp[j+2]||vel[j]||vel[j+1]||vel[j+2])) continue;
          any=true;
          for(let a=0;a<3;a++){
            vel[j+a]+=(-springK*disp[j+a]-SPRING_C*vel[j+a])*h;
            if(a===1) vel[j+1]-=0.10*LOGO.w*h*Math.min(1,Math.abs(disp[j+1])/(LOGO.w*0.3));
            disp[j+a]+=vel[j+a]*h;
          }
          // dinding lunak asimtotik, bukan potongan keras di batas
          const dm=Math.hypot(disp[j],disp[j+1],disp[j+2]);
          if(dm>dsoft){ const mapped=dsoft+(dmax-dsoft)*
              Math.tanh((dm-dsoft)/(dmax-dsoft)), k=mapped/dm;
            disp[j]*=k; disp[j+1]*=k; disp[j+2]*=k; }
          if(Math.abs(disp[j])<0.0002&&Math.abs(disp[j+1])<0.0002&&
             Math.abs(disp[j+2])<0.0002&&Math.abs(vel[j])<0.002&&
             Math.abs(vel[j+1])<0.002&&Math.abs(vel[j+2])<0.002)
            disp[j]=disp[j+1]=disp[j+2]=vel[j]=vel[j+1]=vel[j+2]=0;
        }
        if(!any) pt.dispActive=false;
      }
    }
    const tS=now/1000;
    /* Massa granular empuk seperti butiran bean bag (styrofoam):
       bola-bola kecil berdesakan saling bergeser/berguling halus,
       - glyph bergeser/miring sangat tipis sebagai satu massa
         granular (bukan jelly: squash nyaris nol);
       - geseran granular menjalar glyph: fase bergantung posisi,
         butiran tetangga bergerak sekelompok dengan lag halus;
       - tiap titik drift 3D melengkung multi-frekuensi
         (noise-like) dengan gerbang lambat yang memberi jeda;
       - ±75% titik berloncatan/embara bergantian mengikuti busur
         (tier kuat/sedang/ringan); tepi bebas, inti stabil. */
    const squash=0.003*Math.sin(tS*0.62+0.8)+0.0015*Math.sin(tS*1.13+2.4);
    const breathX=(1+squash)*LOGO.scale, breathY=(1-squash*0.8)*LOGO.scale;
    const tilt=0.004*Math.sin(tS*0.44+0.6)+0.002*Math.sin(tS*0.91+2.0);
    const cosT=Math.cos(tilt), sinT=Math.sin(tilt);
    const floatY=0.0382*LOGO.h*logoFloatPhase(tS);
    const swayX=0.006*LOGO.scale*Math.sin(tS*0.29+1.1);
    const org=pt.org, local=pt.local, pos=pt.pos, sc=LOGO.scale;
    for(let i=0;i<pt.n;i++){
      const j=i*3, oi=i*8;
      const hx=local[j], hy=local[j+1];
      // squash + tilt lunak seluruh massa
      let lx=(hx*cosT-hy*sinT)*breathX;
      let ly=(hx*sinT+hy*cosT)*breathY;
      let lz=local[j+2]*sc;
      const p1=org[oi], p2=org[oi+1], f=org[oi+2];
      const gate=0.45+0.55*Math.pow(0.5+0.5*Math.sin(tS*f*0.53+p1),2);
      const amp=org[oi+3]*sc*gate;
      lx+=amp*(0.62*Math.sin(tS*f+p1)+0.38*Math.sin(tS*f*2.31+p2*1.3));
      ly+=amp*(0.55*Math.sin(tS*f*1.37+p2)+0.45*Math.sin(tS*f*0.71+p1*2.1))
          +amp*0.55*Math.pow(Math.max(0,Math.sin(tS*f*0.83+p2)),3);
      lz+=amp*0.85*(0.60*Math.sin(tS*f*0.61+p1*1.7)
                    +0.40*Math.sin(tS*f*1.91+p2*0.7));
      // berguling halus menempel tetangga: orbit lingkaran kecil
      const rollA=tS*f*1.9+p2*2.7, rollR=amp*0.45;
      lx+=Math.cos(rollA)*rollR; ly+=Math.sin(rollA)*rollR*0.8;
      const wAmp=org[oi+4];
      if(wAmp){
        // loncatan/embara bergantian: selubung lebih lebar agar
        // ±25-35% butiran aktif tiap saat, arah berputar pelan,
        // naik busur empuk lalu pulang lembut ke home
        const w=Math.pow(Math.max(0,Math.sin(tS*org[oi+5]*6.283+p1)),2.5);
        if(w>0.001){
          const a=org[oi+6]+tS*(0.04+0.10*((p2*0.37)%1))+0.9*Math.sin(tS*0.11+p2), wa=wAmp*sc*w;
          lx+=Math.cos(a)*wa;
          ly+=Math.sin(a)*wa*0.8+Math.sin(w*Math.PI)*wAmp*sc*0.55;
          lz+=Math.sin(a*1.7+p2)*wa*0.55;
        }
      }
      // geseran granular menjalar melintasi glyph (panjang gelombang
      // pendek = kelompok butiran), tepi lebih bebas, inti tenang
      const free=org[oi+7];
      const wave=Math.sin(hx*5.4+hy*6.6-tS*0.9);
      lx+=wave*0.003*sc*(0.4+0.6*free);
      ly+=Math.cos(hx*4.6-hy*5.8-tS*0.78)*0.0025*sc*(0.4+0.6*free);
      lz+=Math.sin(hx*4.2+hy*5.2-tS*0.8+p1*0.15)*0.004*sc*(0.4+0.6*free);
      // formasi longgar bernapas: tiap butiran mengembang/
      // menyusut dari pusat dengan fase sendiri
      const br=0.012*Math.sin(tS*(0.35+0.30*((p1*0.29)%1))+p1*2.0);
      lx+=hx*sc*br; ly+=hy*sc*br;
      // longsoran granular sesekali: kelompok butiran merosot
      // miring pelan lalu kembali, seperti isi bean bag bergeser
      const slump=Math.pow(Math.max(0,Math.sin(hx*1.9-tS*0.23+Math.sin(hy*2.3))),6);
      lx+=slump*0.0035*sc*free; ly-=slump*0.003*sc*free;
      pos[j]  =LOGO.x+swayX+lx;
      pos[j+1]=LOGO.y+floatY+ly;
      pos[j+2]=LOGO.z+lz;
      // spring pulang per butiran sesudah diacak: mengalir pulang
      // empuk membentuk tD; selama diacak spring diperlemah agar
      // tarikan/adukan jauh terasa, displacement dibatasi 62%
      // lebar logo agar massa tidak meledak hilang
      const disp=pt.disp;
      pos[j]+=disp[j]; pos[j+1]+=disp[j+1]; pos[j+2]+=disp[j+2];
      pt.glow[i]=Math.min(1,Math.hypot(disp[j],disp[j+1],disp[j+2])/(LOGO.w*0.85));
    }
  }


  function draw(){
    resize();
    const wakeDt=(performance.now()-wakeLastDraw)/1000;
    wakeLastDraw=performance.now();
    if(wakeOK){
      wakeUpdateField(wakeDt);
      gl.bindFramebuffer(gl.FRAMEBUFFER,sceneFBO);
      gl.viewport(0,0,canvas.width,canvas.height);
    }
    const asp=canvas.width/canvas.height;
    const ang=current*Math.PI*2;
    const shot=shotAt(current);
    const camFov=shot.fov;
    camPos[0]=LOGO.x+Math.sin(ang)*shot.radius;
    camPos[2]=LOGO.z+Math.cos(ang)*shot.radius;
    camPos[1]=shot.height;
    // Basis kamera dihitung ke array yang sama tiap frame
    // (camRight/camUp/camFwd), tanpa array/map/closure baru.
    let fx=LOGO.x-camPos[0], fy=LOGO.y-camPos[1], fz=LOGO.z-camPos[2];
    const dist=Math.hypot(fx,fy,fz); fx/=dist; fy/=dist; fz/=dist;
    let rx=-fz, ry=0, rz=fx; const rl=Math.hypot(rx,ry,rz)||1;
    rx/=rl; ry/=rl; rz/=rl;
    let ux=ry*fz-rz*fy, uy=rz*fx-rx*fz, uz=rx*fy-ry*fx;
    const tanF=Math.tan(camFov/2);
    const offX=-shot.logoX*tanF*asp*dist, offY=-shot.logoY*tanF*dist;
    const lookX=LOGO.x+rx*offX+ux*offY,
          lookY=LOGO.y+ry*offX+uy*offY,
          lookZ=LOGO.z+rz*offX+uz*offY;
    fx=lookX-camPos[0]; fy=lookY-camPos[1]; fz=lookZ-camPos[2];
    const fl=Math.hypot(fx,fy,fz); fx/=fl; fy/=fl; fz/=fl;
    rx=-fz; ry=0; rz=fx; const rl2=Math.hypot(rx,ry,rz)||1;
    rx/=rl2; ry/=rl2; rz/=rl2;
    ux=ry*fz-rz*fy; uy=rz*fx-rx*fz; uz=rx*fy-ry*fx;
    const roll=reduced?0:bank;
    const cr=Math.cos(roll), sr=Math.sin(roll);
    camRight[0]=rx*cr+ux*sr; camRight[1]=ry*cr+uy*sr; camRight[2]=rz*cr+uz*sr;
    camUp[0]=ux*cr-rx*sr; camUp[1]=uy*cr-ry*sr; camUp[2]=uz*cr-rz*sr;
    camFwd[0]=fx; camFwd[1]=fy; camFwd[2]=fz;
    const lookAt=draw._lookAt||(draw._lookAt=[0,0,0]);
    lookAt[0]=lookX; lookAt[1]=lookY; lookAt[2]=lookZ;
    const mvp=M.mul(mvpScratch,
      M.persp(perspScratch,camFov,asp,0.08,60),
      M.look(lookScratch,camPos,lookAt,camUp));
    camMvp=mvp;
    const nowS=reduced?0:performance.now()/1000;
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    gl.clearColor(0.004,0.035,0.024,1); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.useProgram(bgProg);
    const B=GL_LOC.bg;
    gl.uniform3fv(B.uCam,camPos);
    gl.uniform3fv(B.uFwd,camFwd);
    gl.uniform3fv(B.uRight,camRight);
    gl.uniform3fv(B.uUp,camUp);
    gl.uniform1f(B.uTan,tanF);
    gl.uniform1f(B.uAsp,asp);
    gl.uniform1f(B.uTime,nowS);
    const floatPulse=0.5+0.5*logoFloatPhase(nowS);
    gl.uniform3f(B.uLogoShadow,
      0.42-0.16*floatPulse,
      LOGO.w*(0.50-0.07*floatPulse),
      LOGO.w*(0.24-0.035*floatPulse));
    const ducks=ducksScratch; ducks.fill(0);
    const project=(x,y,z)=>{
      const cw=mvp[3]*x+mvp[7]*y+mvp[11]*z+mvp[15];
      if(cw<=0.1) return null;
      projScratch[0]=(mvp[0]*x+mvp[4]*y+mvp[8]*z+mvp[12])/cw;
      projScratch[1]=(mvp[1]*x+mvp[5]*y+mvp[9]*z+mvp[13])/cw;
      projScratch[2]=cw;
      return projScratch; };
    const lc=project(LOGO.x,LOGO.y,LOGO.z);
    if(lc){
      const lcx=lc[0], lcy=lc[1];
      const ex=project(LOGO.x+camRight[0]*LOGO.w/2,LOGO.y+camRight[1]*LOGO.w/2,
                       LOGO.z+camRight[2]*LOGO.w/2);
      const exx=ex?ex[0]:null;
      const ey=project(LOGO.x+camUp[0]*LOGO.h/2,LOGO.y+camUp[1]*LOGO.h/2,
                       LOGO.z+camUp[2]*LOGO.h/2);
      if(!logoScreen) logoScreen={x:0,y:0,rx:90,ry:90};
      logoScreen.x=(lcx*0.5+0.5)*innerWidth;
      logoScreen.y=(0.5-lcy*0.5)*innerHeight;
      logoScreen.rx=exx!==null?Math.max(24,Math.abs(exx-lcx)*0.5*innerWidth):90;
      logoScreen.ry=ey?Math.max(24,Math.abs(ey[1]-lcy)*0.5*innerHeight):90;
    }
    for(let i=0;i<3;i++){
      const d=duckCfg[i];
      const a=d.c+Math.sin(nowS*d.sp+d.ph)*d.amp;
      const swim=Math.tanh(Math.cos(nowS*d.sp+d.ph)*2.5); // balik arah bebek mengalir
      const x=Math.sin(a)*d.r, z=-Math.cos(a)*d.r;
      const y=-0.85+0.10+Math.sin(nowS*0.9+i*2.1)*0.015;
      const pp=project(x,y,z); if(!pp) continue;
      const px=pp[0], py=pp[1];
      const a2=a+0.05*swim;
      const ahead=project(Math.sin(a2)*d.r,y,-Math.cos(a2)*d.r);
      const dir=ahead&&ahead[0]<px ? -1 : 1;
      const ddist=Math.hypot(x-camPos[0],z-camPos[2]);
      const scale=Math.min(0.115,0.34/(ddist*tanF));
      ducks[i*4]=px; ducks[i*4+1]=py; ducks[i*4+2]=scale; ducks[i*4+3]=dir;
    }
    gl.uniform4fv(B.uDucks,ducks);
    const bPos=B.aPos;
    gl.enableVertexAttribArray(bPos);
    gl.bindBuffer(gl.ARRAY_BUFFER,bgBuf);
    gl.vertexAttribPointer(bPos,2,gl.FLOAT,false,0,0);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.disableVertexAttribArray(bPos);
    gl.enable(gl.DEPTH_TEST);
    // rerumputan berumpun tanjung/selatan + reeds tepi air;
    // alpha tepi/dekat dilembutkan, depth tetap ditulis agar
    // reeds foreground benar di depan logo (kedalaman orbit).
    if(grass){
      gl.useProgram(grassProg);
      const G=GL_LOC.grass;
      gl.uniformMatrix4fv(G.uMVP,false,mvp);
      gl.uniform1f(G.uTime,nowS);
      const gPos=G.aPos, gData=G.aData, gEdge=G.aEdge;
      gl.enableVertexAttribArray(gPos); gl.enableVertexAttribArray(gData);
      gl.enableVertexAttribArray(gEdge);
      gl.bindBuffer(gl.ARRAY_BUFFER,grass.posBuf);
      gl.vertexAttribPointer(gPos,3,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,grass.dataBuf);
      gl.vertexAttribPointer(gData,4,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,grass.edgeBuf);
      gl.vertexAttribPointer(gEdge,1,gl.FLOAT,false,0,0);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArrays(gl.TRIANGLES,0,grass.n);
      gl.disable(gl.BLEND);
      gl.disableVertexAttribArray(gPos); gl.disableVertexAttribArray(gData);
      gl.disableVertexAttribArray(gEdge);
    }
    if(pt){
      gl.useProgram(ptProg);
      const P=GL_LOC.pt;
      gl.uniformMatrix4fv(P.uMVP,false,mvp);
      // titik ikut mengecil sebanding logo agar massa tetap padat
      // tetapi tidak menggumpal pada glyph yang lebih ramping
      gl.uniform1f(P.uSize,
                   0.0098*Math.pow(LOGO.scale,0.65));
      gl.uniform1f(P.uCamDist,dist);
      gl.uniform1f(P.uH,canvas.height);
      gl.uniform1f(P.uTime,nowS);
      const pPos=P.aPos, pCol=P.aCol, pDot=P.aDot, pPhase=P.aPhase, pGlow=P.aGlow;
      gl.enableVertexAttribArray(pPos); gl.enableVertexAttribArray(pCol);
      gl.enableVertexAttribArray(pDot); gl.enableVertexAttribArray(pPhase);
      if(pGlow>=0) gl.enableVertexAttribArray(pGlow);
      gl.bindBuffer(gl.ARRAY_BUFFER,pt.posBuf);
      // bufferSubData: alokasi GPU sekali di buildParticles,
      // per frame hanya isi yang diperbarui
      gl.bufferSubData(gl.ARRAY_BUFFER,0,pt.pos);
      gl.vertexAttribPointer(pPos,3,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,pt.colBuf);
      gl.vertexAttribPointer(pCol,3,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,pt.dotBuf);
      gl.vertexAttribPointer(pDot,2,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,pt.phaseBuf);
      gl.vertexAttribPointer(pPhase,1,gl.FLOAT,false,0,0);
      if(pGlow>=0){ gl.bindBuffer(gl.ARRAY_BUFFER,pt.glowBuf);
        gl.bufferSubData(gl.ARRAY_BUFFER,0,pt.glow);
        gl.vertexAttribPointer(pGlow,1,gl.FLOAT,false,0,0); }
      // OKLUSI BENAR: depth test + depth write menyala, jadi titik
      // terdekat kamera menutupi yang jauh apa pun urutan gambarnya.
      // (Dulu depthMask(false): semua lapis tercampur alpha dan sisi
      // jauh ikut mendominasi.) Alpha-test di shader membuang tepi
      // pudar sebelum menulis depth, jadi tidak ada halo kotak.
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      gl.depthFunc(gl.LEQUAL);
      gl.depthMask(true);
      gl.drawArrays(gl.POINTS,0,pt.n);
      gl.disable(gl.BLEND);
      gl.disableVertexAttribArray(pPos); gl.disableVertexAttribArray(pCol);
      gl.disableVertexAttribArray(pDot); gl.disableVertexAttribArray(pPhase);
      if(pGlow>=0) gl.disableVertexAttribArray(pGlow);
    }
    if(wakeOK) wakeComposite(nowS);
  }

  let lastStageP=null;
  function applyStage(p){
    roomProgressValue=p;
    if(lastStageP!==null && Math.abs(p-lastStageP)<0.00005) return;
    lastStageP=p;
    stage.style.setProperty("--room-progress",p.toFixed(4));
    stage.classList.toggle("room-entered",p>.3);
    stage.classList.toggle("room-deep",p>.72);
  }
  function readTarget(){ /* orbit dikendalikan drag/roda/panah, bukan scroll halaman */ }
  // Sensitivitas roda diturunkan jauh: satu notch 100px hanya ~6,5
  // derajat (sebelumnya ~16,2), tambahan per event dibatasi, dan
  // target tidak boleh lari jauh di depan posisi kamera sekarang
  // (maks ~16 derajat) supaya sesudah scroll berhenti putaran
  // tidak meluncur kebablasan. Drag/panah memakai batas longgar.
  const WHEEL_FACTOR=0.0004;     // putaran per px: notch 100px ~2,6 derajat
  const WHEEL_EVENT_MAX_PX=220;    // maks ~2,9 derajat per event
  const WHEEL_LEAD_MAX=0.09;      // target maks ~7,6 derajat di depan kamera
  const orbitBy=(d,leadMax=Infinity)=>{
    if(reduced) return;
    lastOrbitInputAt=performance.now();
    target+=d;
    if(Number.isFinite(leadMax))
      target=current+softCap(target-current,leadMax);
    target=clampOrbitTarget(target); // mentok di bab 1 / bab 6 Konsultasi
    requestTick();
  };
  // Normalisasi deltaMode: pixel apa adanya (mouse notch ~100,
  // trackpad kecil-kecil), line ~32px/baris (notch Firefox 3 baris
  // ~96px), page dibatasi per event di bawah.
  const wheelPx=e=>{
    const unit=e.deltaMode===1?32:e.deltaMode===2?320:1;
    const px=(e.deltaY+e.deltaX)*unit;
    return softCap(px,WHEEL_EVENT_MAX_PX);
  };
  window.__dptOrbitTuning={wheelFactor:WHEEL_FACTOR,
    wheelEventMaxPx:WHEEL_EVENT_MAX_PX,wheelLeadMaxRev:WHEEL_LEAD_MAX,
    degPerNotch100px:100*WHEEL_FACTOR*360,maxDegPerSec:0.12*360,
    dragMaxDegPerSec:0.13*360,keyboardDegPerPress:18};
  stage.addEventListener("wheel",e=>{
    if(e.target.closest(".panel,.main-nav,.chat-panel")) return;
    e.preventDefault(); orbitBy(wheelPx(e)*WHEEL_FACTOR,WHEEL_LEAD_MAX);
  },{passive:false});
  let dragX=null, dragId=null, dragTouch=false;
  stage.addEventListener("pointerdown",e=>{
    if(dragId!==null || e.target.closest("button,a,.main-nav,.panel,.chat-panel")) return;
    dragX=e.clientX; dragId=e.pointerId; dragTouch=e.pointerType==="touch";
    lastPointer={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()};
    stage.setPointerCapture&&e.pointerId!==undefined&&stage.setPointerCapture(e.pointerId);
  });
  addEventListener("pointermove",e=>{
    wakeSplat(e);
    if(e.pointerType!=="touch"||e.buttons) queuePointerImpulse(e);
  },{passive:true});
  stage.addEventListener("pointermove",e=>{
    if(dragX===null || e.pointerId!==dragId) return;
    const dx=e.clientX-dragX; dragX=e.clientX;
    if(dragTouch){
      /* Sentuh: satu putaran penuh sekitar 2,2 lebar layar, target
         boleh memimpin lebih jauh agar usapan cepat tidak terasa
         ditahan; servo tetap membatasi kecepatan take panjang. */
      orbitBy(-dx/(Math.max(320,innerWidth)*2.0),0.10);
    }else{
      orbitBy(-dx*0.0011,0.07); // drag panjang: ~1471px per putaran penuh
    }
  },{passive:true});
  const endDrag=e=>{
    if(e && dragId!==null && e.pointerId!==dragId) return;
    dragX=null; dragId=null; dragTouch=false;
    lastOrbitInputAt=performance.now(); // dwell dihitung sejak jari lepas
  };
  stage.addEventListener("pointerup",endDrag);
  stage.addEventListener("pointercancel",endDrag);
  stage.addEventListener("pointerleave",()=>{ lastPointer=null; stir.lastMove=Math.min(stir.lastMove,performance.now()-50); });
  addEventListener("keydown",e=>{
    if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    if(e.key==="ArrowLeft") orbitBy(-1/20);
    if(e.key==="ArrowRight") orbitBy(1/20);
  });
  function tick(now){
    raf=null;
    if(destroyed||!visible||document.hidden||!glReady) return;
    const rawDt=(now-last)/1000;
    const dt=Math.min(.05,Math.max(.001,rawDt)); last=now;
    // Kualitas adaptif semua perangkat, default MAKSIMAL persis
    // seperti sebelumnya (renderScale=1). Skala hanya turun bila
    // frame terbukti berat berkelanjutan (EMA >24ms, ~<42fps,
    // dievaluasi tiap 120 frame sesudah masa pemanasan), dan naik
    // lagi bertahap bila frame kembali ringan (EMA <18,5ms).
    // Partikel/rumput tidak pernah dikurangi; yang menyesuaikan
    // hanya resolusi render, itu pun sementara saat terbukti berat.
    if(rawDt>0.004 && rawDt<0.10 && now>adaptiveWarmUntil){
      frameEma=dampF(frameEma,rawDt*1000,3,rawDt);
      if(++frameCount>=45){
        frameCount=0;
        if(frameEma>19 && renderScale>0.58){
          renderScale=Math.max(0.58,renderScale-0.10);
          sizeDirty=true; resize(true);
          adaptiveWarmUntil=now+700;
        }else if(frameEma<15.5 && renderScale<1){
          renderScale=Math.min(1,renderScale+0.05);
          sizeDirty=true; resize(true);
          adaptiveWarmUntil=now+1200;
        }
      }
    }
    // Servo kamera jerk-limited (S-curve): kecepatan yang diinginkan
    // sebanding sisa sudut (ease-out mendekati target), akselerasi
    // dibatasi, dan perubahan akselerasi (jerk) juga dibatasi,
    // jadi start, berhenti, dan balik arah terasa seperti operator
    // kamera profesional: ease-in-out halus, tanpa lompatan
    // kecepatan/akselerasi, berhenti menahan sudut tanpa autoplay.
    // Take sinematik per bab: roda/panah maks 12,6 derajat/detik
    // (satu bab 60 derajat ~4,8 detik saat cruise, hold penuh
    // 36 derajat ~2,9 detik), drag 23,4 derajat/detik; akselerasi dan jerk jauh lebih
    // lembut, settle lebih panjang tetapi tetap mengejar target
    // dan berhenti menahan sudut tanpa luncuran mengganggu.
    // Dwell magnetik: sesudah input berhenti dekat pusat part,
    // target merayap ke pusat agar teks opacity penuh terbaca.
    target=magneticSettleTarget(target,current,dt,
      now-lastOrbitInputAt,dragX!==null);
    // Servo lunak: semua batas tanh/damping eksponensial dan
    // integrasi substep, jadi akselerasi mengalir kontinu
    // seperti air, tanpa sudut piecewise clamp yang terasa kaku.
    const maxVel=dragX!==null?0.15:0.12;
    const maxAcc=dragX!==null?0.34:0.28;
    const sub=Math.max(1,Math.min(6,Math.ceil(dt/(1/120)))), h=dt/sub;
    for(let sIdx=0;sIdx<sub;sIdx++){
      const err=target-current;
      const wantVel=softCap(err*2.6,maxVel*0.95);
      const wantAcc=softCap((wantVel-orbitVel)*4.5,maxAcc);
      orbitAcc=dampF(orbitAcc,wantAcc,4.5,h);
      orbitVel+=orbitAcc*h;
      current+=orbitVel*h;
      if(current<ORBIT_MIN){ current=ORBIT_MIN;
        if(orbitVel<0) orbitVel*=Math.exp(-h*8); }
      if(current>ORBIT_MAX){ current=ORBIT_MAX;
        if(orbitVel>0) orbitVel*=Math.exp(-h*8); }
    }
    if(Math.abs(target-current)<.00015 && Math.abs(orbitVel)<.002){
      current=dampF(current,target,7,dt);
      orbitVel*=Math.exp(-dt*7); orbitAcc*=Math.exp(-dt*7);
    }
    // banking horizon mengejar kecepatan sudut dengan damping halus
    const bankTarget=softCap(-orbitVel*0.28,0.022);
    bank=dampF(bank,bankTarget,1.7,dt);
    applyStage(current);
    updateParts(current);
    stepParticles(now,dt);
    draw();
    raf=requestAnimationFrame(tick); // debu/angin/bebek hidup mandiri
  }
  function requestTick(){
    if(destroyed||raf||!visible||document.hidden||!glReady) return;
    last=performance.now(); raf=requestAnimationFrame(tick);
  }

  function fallback(){
    if(destroyed||fallbackDone) return; fallbackDone=true;
    stage.classList.remove("gl-ready");
    stage.classList.add("landscape-fallback");
    initHeroParticles();
  }

  async function load(){
    const img=new Image();
    await new Promise((ok,no)=>{ img.onload=ok; img.onerror=no; img.src="logo-dpt.webp"; });
    loadState.done=70;
    let asset=null;
    try{
      const buf=await (await fetch("assets/particles.bin?v=20270102warp")).arrayBuffer();
      const v=new DataView(buf);
      if(v.getUint32(0)===0x44505450){
        const count=v.getUint16(4,true), pts=[];
        for(let i=0;i<count;i++){ const o=8+i*3;
          pts.push([v.getUint8(o),v.getUint8(o+1),v.getUint8(o+2)]); }
        asset={bw:v.getUint8(6),bh:v.getUint8(7),pts:phoneLike()?pts.filter((_,i)=>i%3!==2):pts};
      }
    }catch(e){ asset=null; }
    buildParticles(img,asset);
    loadState.done=85;
    // Pemanasan shader saat loading: gambar beberapa frame nyata
    // (lanskap+rumput+partikel) di balik loader agar kompilasi
    // shader, unggah buffer, dan frame pertama yang mahal sudah
    // lewat sebelum tombol Masuk muncul. Kualitas sama persis.
    current=0; target=0;
    stepParticles(performance.now(),1/60);
    draw();
    await new Promise(r=>requestAnimationFrame(r));
    stepParticles(performance.now(),1/60);
    draw();
    if(gl.finish) gl.finish();
    loadState.done=100;
  }

  load().then(()=>{
    if(destroyed) return;
    glReady=true;
    stage.classList.add("gl-ready");
    current=0; target=0; applyStage(current); updateParts(current);
    draw();
    if(reduced) return; // statis: satu frame depan, tanpa orbit scroll
    const io=new IntersectionObserver(en=>{ visible=en[0].isIntersecting; requestTick(); },{threshold:0});
    io.observe(stage);
    const onResize=()=>{ sizeDirty=true; requestTick(); };
    addEventListener("resize",onResize);
    if(window.visualViewport) visualViewport.addEventListener("resize",onResize);
    document.addEventListener("visibilitychange",requestTick);
    roomGLCleanup=()=>{
      destroyed=true; io.disconnect();
      if(raf) cancelAnimationFrame(raf);
      removeEventListener("resize",onResize);
      if(window.visualViewport) visualViewport.removeEventListener("resize",onResize);
      document.removeEventListener("visibilitychange",requestTick);
      roomProgressValue=0;
    };
    window.__dptPerf={get renderScale(){return renderScale;},
      get frameEmaMs(){return frameEma;},defaultScale:1,minScale:0.72,
      adaptive:"turun hanya bila EMA frame >24ms berkelanjutan, naik lagi <18,5ms"};
    requestTick();
  }).catch(()=>{ loadState.done=100; fallback(); });

  canvas.addEventListener("webglcontextlost",e=>{ e.preventDefault(); glReady=false; fallback(); });
  roomGLCleanup=()=>{ destroyed=true; if(raf) cancelAnimationFrame(raf); roomProgressValue=0; };
}

$("#panelClose").addEventListener("click",()=>{ location.hash="#/"; });
addEventListener("keydown",e=>{
  if(e.key==="Escape" && currentPath()!=="/") location.hash="#/";
});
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
    // langsung ke lanskap: orbit drag/roda/panah aktif sejak klik,
    // sambutan hanya lapisan teks singkat di atas lanskap.
    document.body.classList.remove("gate-lock");
    setTimeout(() => document.body.classList.add("welcomed"), reduced ? 1600 : 2900);
    setTimeout(() => {
      box.classList.add("done");
      box.remove();
    }, reduced ? 60 : 1050);
  };
  enter.addEventListener("click", finish, {once:true});
  if(reduced){ ready(); return; }
  let p = 0;
  const startedAt = performance.now();
  const iv = setInterval(() => {
    p = Math.min(100, p + Math.random()*11 + 4);
    // Bar mengikuti kesiapan lanskap + logo partikel yang sebenarnya:
    // Masuk baru muncul sesudah model siap, kecuali lewat 8 detik
    // (fallback gradasi CSS tetap aman).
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



/* Efek kursor: cursor wake WebGL di initRoomStage (distorsi +
   RGB split + ASCII) dan massa partikel comet mengejar kursor,
   menggantikan asap lama. */
