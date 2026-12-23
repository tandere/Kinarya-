// ============================================
// KINARYA — script.js (halaman utama)
// ============================================

// Nomor admin Kinarya (format 62xxxxxxxxxx, tanpa + dan spasi).
// Sesuai brief: +62 895 4296 90690
// Semua tombol/link wa.me di halaman otomatis ikut nomor ini (lihat initWaLinks).
const ADMIN_WA = "62895429690690";

// ============================================
// DATA PORTOFOLIO
// Tiap ID diambil dari link Google Drive (bagian antara /d/ dan /view).
// Pastikan sharing-nya "Anyone with the link".
// Mau nambah karya baru: tambahin ID-nya ke daftar "ids" di kategori yang sesuai
// (jangan lupa koma di antara ID).
// ============================================
function driveEmbedUrl(fileId){
  return `https://drive.google.com/file/d/${fileId}/preview`;
}
function driveThumbUrl(fileId){
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w640`;
}

const PORTFOLIO = {
  rigging: [
    { group: "VTuber Pet", ids: [
      "1oRF8DzHby2nBMTMfrNeTq20_oWUGVQ1_",
      "17nOoXYi7SB69mk3ARhiP6rzn7Qus9Ml0",
      "1zGtLvLhQCpeJLzgSjTeeHdU65yG3QcEA",
      "1Qs61c8uo4SDSVQW91Ma9YweBLooNKsLr",
      "1yVBKqJ6JeAQPi64Tg4y-bp-8jxExb4Es"
    ]},
    { group: "VTuber Model", ids: [
      "1hfc1-IIIshrGfZOIv2kGZKXYNe99Qbmg",
      "1ynCjSOKq1RoZ_wSKhFCSUcLr-OlyqIcR",
      "1GwSOVyD6xE2k8d4yIe-4A6OZrlXHXmy9",
      "1_jcrxpe_vPROaUrd2kyTgUjmT3ds-Ss5",
      "1FSs0iCs3KeXh4HhICCK3L2TnXrqQoiA-",
      "1MqOScBA7PQgj6GBEO3fbRaQN5Q7qIjkt",
      "1HTsgsPhKncFW4oLiofOOH4CmnBATY2rN",
      "19P2i6v12qidyKL5-BE7U6fA_JkrzfvXF",
      "1qgfG3pIrFikzJMQ_QBF34ikR4Z8nzePo"
    ]},
    { group: "VTuber Puppet", ids: [
     "108pdpVL3zt7yq9zTgkERz-hT6c55Yi38",
     "1vqjZ4gYTVV0IGAsEUymmjNfs4gYkLbCE"
    ]},
    { group: "Overlay · Starting Soon", ids: [
      "17N9k8f9gCmNDJK-QUCgQGwCVlZ3Y_nro",
      "1IMQCWBkduDrPThcvHvL3jJrG04uTgYpI",
      "11SdAAbNTiUMthYKqoLf3RbG2JGVycmyK",
      "1Qt67Tp7Jpn9vENSO_1mxrzJiGWI77ib5",
      "1_3USYri6g_pfx-FxxAWbYgekrCNQ71ZC",
      "16ewDmTFFZ6MNXzYJyNi2TOTSpTDKFhbs",
      "19v-_p0hI7QtTF2F6x9qtHAlFOhSJNNqJ",
      "1RU3CN3aNIWa-g7Q5fAETbMdTcgEp40xL",
      "1uxU-i12K32LT-rUulphPD6uRd3I4OinO",
      "1DuxoHGPEwJP0qTQvfmpaEs7dOP0ZS5kE",
      "1W9zgWlcqdhPdY7qjoZdzgm0DQ8WwBrSk",
      "14nLXHIH5G0lSS5RfF902pv2Hy4vT7-8g",
      "1uCeJa4lahN1FWWME_Kgzvcka2l1dsja5",
      "1oWiX7CmuNpyYzqa-cUN9VlyP8OOTPrXq",
      "1nJwC-ibKtD0VezuBWU3R7uZbEq48FIbL",
      "1GM2_oVXsuXcW1pGmzpUhOKEOv1qCzIVa",
      "1Na_GSJdndkTvohxNph3CDRquWUltwuzN",
      "19tUz8GsnrmzY28dPV-jP9VPvDAOQeGzM"
    ]},
    { group: "Overlay · Be Right Back", ids: [
      "1RLfrRH8AY4BRPvd6z33CcP6e-lKWwX3y",
      "1IHCTsLJoRVIEKYiNwALPa4B8ZTwaFVzo",
      "1iO29ZgdLdRlIh_pL2Odu2VGxJv-P1gaP",
      "1Dm1HeVpxgHFpFiZwNH_pZHM-yVx-4n7p",
      "1ROzKQpHxBeNCmecZbWoCpKDVJGJ28gAQ"
    ]},
    { group: "Overlay · Stream End", ids: [
      "1-LsrFZBJKUzVxbo0zZ6BgrAeFivxlLxL",
      "1n8vHosMGhGBNB6nIjanxdDLLkrJUPBmT",
      "1E4IQOVojlq57EdIpoyv9n_vpZYy9N2Wb",
      "18Yg08YPjcJ4iGA2075TxwztdfjQ7Hymg"
    ]},
    { group: "Overlay · Animation", ids: [
      "1YAHuCMmDYUEerw0DcXGPeKbuQ_N3rb2Y"
    ]},
    { group: "Overlay · Icon", ids: [
      "1nXCRti-WkUloUZ2v6-UhoQWY2xb1ig09",
      "1NxMFZDbS03M8ZcrNpUZPAO1zb684KAdH"
    ]},
    { group: "Overlay · Panels", ids: [
      "18Xx5jYR-R7ll6oDrYK4XqPYLo5gSqdk2"
    ]},
    { group: "Overlay · Background", ids: [
      "12WfSdgpD7eS8C89xsKYznMdXTtOtHHXr",
      "1vyvrkjYTTboTyZ3n5VH_JPi1EQAfwmfI",
      "1yhxZLQBKQ2W0SwZ0hORJ1UwfZ2982QAi",
      "1LZx71xxdCegf6P3jf94m36Am3Lc4jebJ",
      "132B_WVGFKBl3W5NLifr52Q5MrxJtKeb9",
      "1g5mW1E2RAmgtBFYFXbVR9iOZKUu5i1hV",
      "1IzTSrEpG_YAEgUcINh9C4S_zZoBtd1OJ",
      "1dbHgKc71kOWNJh1E6-6MwDtx08Fbeyag",
      "1f2tRuwZloEcbkvTKKObUI1cZMRsIIKfY",
      "19GtuCUyXsrbFmI8gvWSsQ7rPJ38R83PZ",
      "1SzgBoesD1EgXf6vTdgBVL-t6foDhZJo0",
      "1UzveG77VYtNmAD5ynm3BV4KTjZYiHulO",
      "1oFRzpqsaNRS4eTr6PBSZPC9sq_fQ5U2Y",
      "1bWZmNS1IKCg1WXMeMc0vHq0WYsA8OvHq"
    ]},
    { group: "Overlay · Boobs Overlays", ids: [
      "13LGolkyX-SXVfUKANGwhjjYJLWC8rktT",
      "1fqSNR_24mPLQOqG_prb_i07ydV5iDAYv",
      "1Yi_sWJzfex0oWXUp2MoMEAUib_REgjSQ",
      "1yu4xAlGMzhoV0dh94B7EJHZ0Qs1n2soB",
      "1rpbzqnny607JG2QFO0_1vWHz_J_6hnBW",
      "15hakSa5Dr-2ZiCi9srUwpBeHspX7ki0y",
      "1G2r4OnN5LIyCkFiD4hEYO15BZID7DwTr"
    ]},
    { group: "Animasi Logo", ids: [
      "1V4NTCabxTjG4YE5wHgSx0zzCaPNxc4Fq",
      "15QpOw8UM0wi9G9C3pe4IwW0ZjY3OSUpF",
      "17dfUF2EM1aHhy6kcvjer5zjYMY3CyzLk",
      "10ygQ6NjC146Hu7lbRkzdpdzj_efHRhVC"
    ]},
    { group: "Animasi Emote", ids: [
      "1gbqWqjKox0vdWj8byh--sySdWqE5qjux",
      "18pr7FrgtKNvja6hkDnBRCMROaMHGAqDR",
      "1AL5nZmd2R7pVLeS0yqSAS3oprVNHYwb9",
      "1TWvyPbp8TCvJ2bRSaWVTYVZHHRMndtNQ",
      "1imTG79VZC3XJWDWGegAhAdHaC5eUCaE-",
      "1BQgReGQbVVzR686767h5p01L4aXzzQgq",
      "1EKJS_1jbkROmWVUmNEpqM2TyrmXhldMm",
      "1ICxbldVf7t98lXIplkJSE5U6wu_VZy4J",
      "1TxrEegRxeatDxNVS_UoqXh_OKTdvNmiV",
      "1N_AvBFqxDa2u7eb_gUpbWlNIMqWZyXQ5",
      "1qDLeRtKg1Ab6Tt6xKizjNF8_QFxrY1hh",
      "16Tcime2xw2i-bjeK8lmC3X27EA23lV5d",
      "1LnygUtwcjrMF69t5GhUWqvdrRCdwMMoK",
      "1ES4m6zIH53k2lEeABgP1qarRtpJC77yZ",
      "1w6W4aOob2z-HHhDSI7aKNAaRhl4Y_dxP",
      "1Tqxi3SQ3QJ-J5BSvPR_BuEHKngoJ9NxZ",
      "1al_KY2MZSNBQlgQbEdudfIKHN4zckvBL",
      "1UCzbNEzM4WVLUaxkLxDj4uvRgb1u_Axf",
      "1JTt6rvHgjX28o_TymSMaX_2R7kQae1oX",
      "1MOwxEdLWeAYTzEe9OzsMTozOh6SMufYF",
      "1vwW6l_2MDb_EqIluISei32Gw235x53wV",
      "1UE56Oida2pSo51zm9ZOjOixIPEsgr7BK"
    ]},
    { group: "Animasi Banner", ids: [
      "169kJNAbCIqd-5V2cCiF9LI_8B_vQwebT",
      "1dfRKvHzhkXIGXr0-0KW2bxTb-8Cf-GDy",
      "1Nko7LCEYPRPux8H1kXXZ39zJ4uaSRcfh",
      "1UNcT2rUJLAbmWTdVC2BTCwMOxGdFwMnh",
      "1uGMOapRycQC9DhMRMF_Xkk3Wx5RmKBCJ",
      "19E_YkNds6BMV2FmEY0jBBR9gJgmW6zES",
      "1XanpOSOpJ_WFWjXhQ2CSh7TJjsfZAAc-"
    ]},
    { group: "Animasi Illustration", ids: [
      "1RqWI8FLUr2m-J7ET1kt4SaYYRZGrCMHA",
      "1ebxH_mKvnXgUumgU9i9p-i2w6uKrOEuE",
      "1HsMSKHIkUtmkfYIztYjaQPgjwyhmnJlL",
      "14y98UWuVvfMurUbSrEaXXFttw84HqEHl",
      "1LUdneTxKeCZszCzwtOmEPXiiKK4mYF1Q",
      "1RPwTj0TE77awQR3UM6wZUivOVADFwOwD",
      "1jylcy5za_LhsvAOR2H0itKJjJ1XafYEu",
      "1uyr1ZNde-whQKUDKgIAAqWKKUvbsY3_7"
    ]}
  ],
  vroid: [
    { group: "VRoid · Modeling", ids: [
      "18Ct4HhJ6MUdgL7ti0I-s8Mt1P6nfzALg"
    ]},
    { group: "VRoid · Teksturing", ids: [
      "1dHQ1Es9Ge5bFn2k_bz6aUvm5D43od8kF"
    ]},
    { group: "VRoid · Rigging", ids: [
      "1t0uISgBCSG0HD88ascqzmHFVLUBc4KfA",
      "17_n0YrHX9dryrojG1XfNR09DYg6h1YXJ",
      "1N_X_QymwWCv3wZTB2k3vWA64Gp-wC3VI",
      "1dk2Q1CWanMCtOEaSaDbrV3iHfFS7ioeG",
      "1-da-M4h9aF7aI79mamV0spmNS03nVlNR",
      "1B9XL3XQjWr_czyPxD02yUhjHPjQV6Bmx",
      "1jbX0XI5zX97bMBe7yZL3W_p7TadU8GBt",
      "1_5FeG7WmM6pScIgV5kPi1s9o_AkoCJOm",
      "1CxeDnCRBAOX8PdGrQtfZ85Tpa82Vwjoh",
      "1wVUAJ4aZgvBDHGd59gYCIAKEXsh50yFK",
      "12JZK-p-DYp2BGgxKIUhbIbVYPvqzcD8F",
      "1VE0NxS_-bI6Goe_hSYg_q7IPPL8WacSG",
      "1ZX0mmM_0UJKcrlDbeG7abcVwNS88QyuJ",
      "1IuVdLw5RR7yCuvuyDYvNuWNFuajuyPX8",
      "1v6D5ty3LJ4EyFSVkFMsrFpD3bQpIJC7r"
    ]}
  ]
};

function renderPortfolio(){
  Object.entries(PORTFOLIO).forEach(([tab, groups])=>{
    const container = document.getElementById(`karya-${tab}`);
    if(!container) return;
    container.innerHTML = groups.map(g => `
      <div class="karya-group">
        <h3>${g.group} <span style="color:var(--muted);font-weight:400;font-size:.85rem;">· ${g.ids.length} karya</span></h3>
        <div class="karya-grid">
          ${g.ids.map((id,i)=>`
            <div class="karya-card" data-id="${id}">
              <img class="karya-thumb" src="${driveThumbUrl(id)}" alt="${g.group} ${i+1}" loading="lazy"
                   onerror="this.style.display='none'">
              <div class="play-overlay"><div class="play-icon">▶</div></div>
              <div class="karya-label">${g.group} ${i+1}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `).join("");
  });

  document.querySelectorAll(".karya-card").forEach(card=>{
    card.addEventListener("click", ()=> openVideoModal(card.dataset.id));
  });
}

function openVideoModal(fileId){
  const overlay = document.getElementById("videoModal");
  const box = document.getElementById("videoModalBox");
  box.innerHTML = `<iframe src="${driveEmbedUrl(fileId)}" allow="autoplay" allowfullscreen></iframe>`;
  overlay.classList.add("open");
}
function closeVideoModal(){
  document.getElementById("videoModal").classList.remove("open");
  document.getElementById("videoModalBox").innerHTML = "";
}

// ---------- Tabs (dipakai buat Karya & Alur Kerja) ----------
function setupTabs(groupSelector){
  document.querySelectorAll(groupSelector).forEach(group=>{
    const buttons = group.querySelectorAll(".tab-btn");
    buttons.forEach(btn=>{
      btn.addEventListener("click", ()=>{
        buttons.forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");
        const target = btn.dataset.target;
        group.parentElement.querySelectorAll(".tab-panel").forEach(p=>p.classList.remove("active"));
        document.getElementById(target).classList.add("active");
      });
    });
  });
}

// ---------- Semua link wa.me ikut nomor ADMIN_WA ----------
function initWaLinks(){
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>{
    a.href = `https://wa.me/${ADMIN_WA}`;
  });
}

// ---------- Project Agreement form ----------
const agreementForm = document.getElementById("agreementForm");
let lastAgreement = null;

if(agreementForm){
  agreementForm.addEventListener("submit", async (e)=>{
    e.preventDefault();
    const data = {
      namaStudio: document.getElementById("f-studio").value.trim(),
      namaCircle: document.getElementById("f-circle").value.trim(),
      jenisOrder: document.getElementById("f-jenis").value,
      noWhatsapp: document.getElementById("f-wa").value.trim(),
      deadline: document.getElementById("f-deadline").value,
      totalFee: document.getElementById("f-fee").value.trim(),
      referensi: document.getElementById("f-referensi").value.trim(),
      linkFile: document.getElementById("f-link").value.trim(),
      notes: document.getElementById("f-notes").value.trim(),
      status: "baru",
      timestamp: firebase.firestore.FieldValue.serverTimestamp()
    };

    const submitBtn = agreementForm.querySelector(".submit-btn");
    submitBtn.disabled = true;
    submitBtn.textContent = "Mengirim...";

    try{
      await db.collection("agreements").add(data);
      lastAgreement = data;
      agreementForm.style.display = "none";
      document.getElementById("agreementConfirm").classList.add("show");
    }catch(err){
      console.error(err);
      alert("Waduh, gagal simpan data. Coba cek koneksi kamu terus coba lagi ya.");
    }finally{
      submitBtn.disabled = false;
      submitBtn.textContent = "✨ Kirim & Simpan Konfirmasi";
    }
  });
}

// Susun pesan WA per baris, lalu di-encode biar karakter kayak & # % gak bikin pesan kepotong
function sendAgreementToWA(){
  if(!lastAgreement) return;
  const d = lastAgreement;
  const lines = [
    "Halo kak Kinarya! Aku mau booking project ya~",
    "",
    `*Nama Studio:* ${d.namaStudio || "-"}`,
    `*Nama Circle:* ${d.namaCircle || "-"}`,
    `*Jenis Order:* ${d.jenisOrder || "-"}`,
    `*Deadline:* ${d.deadline || "-"}`,
    `*Total Fee:* ${d.totalFee || "-"}`,
    `*Referensi:* ${d.referensi || "-"}`,
    `*Link File:* ${d.linkFile || "-"}`,
    `*Notes:* ${d.notes || "-"}`,
    "",
    `No WA aku: ${d.noWhatsapp || "-"}`
  ];
  window.open(`https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
}

function resetAgreementForm(){
  agreementForm.reset();
  agreementForm.style.display = "block";
  document.getElementById("agreementConfirm").classList.remove("show");
  lastAgreement = null;
}

// Export PNG: bikin kartu rangkuman agreement (lengkap), bukan cuma kotak "terkonfirmasi"
function exportAgreementPNG(){
  if(!lastAgreement || !window.html2canvas) return;
  const d = lastAgreement;

  const card = document.createElement("div");
  card.style.cssText = "position:fixed;left:-9999px;top:0;width:520px;padding:28px;" +
    "background:#131317;color:#F5F5F2;font-family:Poppins,sans-serif;border:1px solid #F5B93D;border-radius:14px;";

  const title = document.createElement("div");
  title.textContent = "✨ Kinarya · Project Agreement";
  title.style.cssText = "font-size:18px;font-weight:700;color:#F5B93D;margin-bottom:16px;";
  card.appendChild(title);

  [
    ["Nama Studio", d.namaStudio], ["Nama Circle", d.namaCircle],
    ["Jenis Order", d.jenisOrder], ["No WhatsApp", d.noWhatsapp],
    ["Deadline", d.deadline], ["Total Fee", d.totalFee],
    ["Referensi", d.referensi], ["Link File", d.linkFile], ["Notes", d.notes]
  ].forEach(([k,v])=>{
    const row = document.createElement("div");
    row.style.cssText = "margin-bottom:10px;font-size:13px;word-break:break-word;";
    const key = document.createElement("div");
    key.textContent = k;
    key.style.cssText = "color:#9a9aa5;font-size:11px;";
    const val = document.createElement("div");
    val.textContent = v || "-";
    row.appendChild(key); row.appendChild(val);
    card.appendChild(row);
  });

  document.body.appendChild(card);
  html2canvas(card, {backgroundColor:"#131317"}).then(canvas=>{
    const link = document.createElement("a");
    link.download = "kinarya-project-agreement.png";
    link.href = canvas.toDataURL();
    link.click();
  }).finally(()=> card.remove());
}

// ---------- Feedback form ----------
let selectedRating = null;
document.querySelectorAll(".emoji-opt").forEach(opt=>{
  opt.addEventListener("click", ()=>{
    document.querySelectorAll(".emoji-opt").forEach(o=>o.classList.remove("selected"));
    opt.classList.add("selected");
    selectedRating = opt.dataset.value;
  });
});

const feedbackForm = document.getElementById("feedbackForm");
if(feedbackForm){
  feedbackForm.addEventListener("submit", async (e)=>{
    e.preventDefault();
    if(!selectedRating){
      alert("Pilih dulu rating kepuasannya ya~");
      return;
    }
    const data = {
      rating: selectedRating,
      nama: document.getElementById("fb-nama").value.trim(),
      masukan: document.getElementById("fb-masukan").value.trim(),
      timestamp: firebase.firestore.FieldValue.serverTimestamp()
    };
    try{
      await db.collection("feedbacks").add(data);
      feedbackForm.style.display = "none";
      document.getElementById("feedbackConfirm").classList.add("show");
    }catch(err){
      console.error(err);
      alert("Gagal kirim masukan, coba lagi ya.");
    }
  });
}

function sendFeedbackToWA(){
  const nama = document.getElementById("fb-nama").value.trim() || "Klien";
  const masukan = document.getElementById("fb-masukan").value.trim();
  const rating = selectedRating ? `Rating: ${selectedRating}\n` : "";
  const text = `Halo kak Kinarya! Mau kasih masukan nih dari ${nama}:\n${rating}${masukan}`;
  window.open(`https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(text)}`, "_blank");
}

// ---------- Mode Slide ----------
// Tiap bagian web (Beranda, Karya, Alur Kerja, Harga, Booking, Masukan) jadi satu "slide".
// Pindah lewat menu bawah, menu atas, tombol panah di keyboard, atau geser kiri-kanan di HP.
// Kalau ada bagian yang isinya panjang, bagian itu bisa di-scroll di dalam slide-nya sendiri.
const SLIDE_DEFS = [
  { id:"top",     label:"Beranda",    icon:"🏠", sel:".hero" },
  { id:"karya",   label:"Karya",      icon:"🎬" },
  { id:"flow",    label:"Alur Kerja", icon:"🧭" },
  { id:"harga",   label:"Harga",      icon:"💰" },
  { id:"booking", label:"Booking",    icon:"📝" },
  { id:"masukan", label:"Masukan",    icon:"💬" }
];

function initSlides(){
  const slides = SLIDE_DEFS.map(d => ({
    ...d,
    el: d.sel ? document.querySelector(d.sel) : document.getElementById(d.id)
  })).filter(s => s.el);
  if(slides.length < 2) return;   // kalau struktur halaman beda, tampilan biasa (scroll) tetap dipakai

  document.body.classList.add("slide-mode");
  slides.forEach(s => s.el.classList.add("slide"));

  // Footer ikut tampil di slide Beranda
  const footer = document.querySelector("footer");
  if(footer) slides[0].el.appendChild(footer);

  // Menu bawah (dock)
  const dock = document.createElement("div");
  dock.className = "slide-dock";
  dock.innerHTML =
    `<button class="dock-arrow" data-dir="-1" aria-label="Sebelumnya">‹</button>
     <div class="dock-items">${slides.map((s,i)=>
       `<button class="dock-item" data-i="${i}"><span class="di">${s.icon}</span><span class="dl">${s.label}</span></button>`
     ).join("")}</div>
     <button class="dock-arrow" data-dir="1" aria-label="Berikutnya">›</button>`;
  document.body.appendChild(dock);

  const nav = document.querySelector(".nav");
  function setHeights(){
    const root = document.documentElement.style;
    if(nav)  root.setProperty("--nav-h",  nav.offsetHeight + "px");
    root.setProperty("--dock-h", dock.offsetHeight + "px");
  }
  setHeights();
  window.addEventListener("resize", setHeights);

  let current = -1;
  function go(i, push = true){
    i = Math.max(0, Math.min(slides.length - 1, i));
    if(i === current) return;
    const dir = current < 0 ? 0 : (i > current ? 1 : -1);
    slides.forEach((s,k)=>{
      s.el.classList.toggle("active", k === i);
      s.el.classList.remove("from-right","from-left");
    });
    if(dir) slides[i].el.classList.add(dir > 0 ? "from-right" : "from-left");
    slides[i].el.scrollTop = 0;
    current = i;

    dock.querySelectorAll(".dock-item").forEach((b,k)=> b.classList.toggle("active", k === i));
    document.querySelectorAll(".nav-links a").forEach(a=>
      a.classList.toggle("active", a.getAttribute("href") === "#" + slides[i].id));
    dock.querySelector('[data-dir="-1"]').disabled = (i === 0);
    dock.querySelector('[data-dir="1"]').disabled  = (i === slides.length - 1);

    if(push){
      try{ history.replaceState(null, "", "#" + slides[i].id); }catch(e){}
    }
  }

  function indexFromHash(){
    const id = location.hash.replace("#","");
    const k = slides.findIndex(s => s.id === id);
    return k < 0 ? 0 : k;
  }

  // Klik menu bawah
  dock.addEventListener("click", (e)=>{
    const item = e.target.closest(".dock-item");
    const arrow = e.target.closest(".dock-arrow");
    if(item) go(Number(item.dataset.i));
    else if(arrow && !arrow.disabled) go(current + Number(arrow.dataset.dir));
  });

  // Semua link "#bagian" (menu atas, tombol di hero, footer) pindah slide, bukan scroll
  document.addEventListener("click", (e)=>{
    const a = e.target.closest('a[href^="#"]');
    if(!a) return;
    const k = slides.findIndex(s => "#" + s.id === a.getAttribute("href"));
    if(k < 0) return;
    e.preventDefault();
    go(k);
  });

  window.addEventListener("hashchange", ()=> go(indexFromHash(), false));

  // Panah kiri/kanan di keyboard
  document.addEventListener("keydown", (e)=>{
    if(e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    if(e.target.closest("input,textarea,select,[contenteditable]")) return;
    if(document.getElementById("videoModal")?.classList.contains("open")) return;
    go(current + (e.key === "ArrowRight" ? 1 : -1));
  });

  // Geser kiri/kanan di HP
  let sx = 0, sy = 0, startTarget = null;
  document.addEventListener("touchstart", (e)=>{
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; startTarget = e.target;
  }, {passive:true});
  document.addEventListener("touchend", (e)=>{
    if(!startTarget || startTarget.closest("input,textarea,select,iframe,.modal-overlay,.price-table,.slide-dock")) return;
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if(Math.abs(dx) > 80 && Math.abs(dx) > Math.abs(dy) * 1.6){
      go(current + (dx < 0 ? 1 : -1));
    }
  }, {passive:true});

  go(indexFromHash(), false);
}

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", ()=>{
  initWaLinks();
  renderPortfolio();
  setupTabs(".tabs");
  initSlides();
  document.getElementById("videoModalClose")?.addEventListener("click", closeVideoModal);
  document.getElementById("videoModal")?.addEventListener("click", (e)=>{
    if(e.target.id === "videoModal") closeVideoModal();
  });
  document.addEventListener("keydown", (e)=>{
    if(e.key === "Escape") closeVideoModal();
  });
});
