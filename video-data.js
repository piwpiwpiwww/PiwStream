const animeList = [
  {
    title: "Naruto Shippuden",
    src: "videos/mob.mp4",
    thumb: "thumbnails/Naruto.jpg",
    desc: "Di Desa Konoha, saat di mana pahatan batu wajah Tsunade telah bertambah di tebingnya, Pasukan Konohamaru yang telah tumbuh menjadi genin, sibuk melakukan misi tingkat-D di bawah pengawasan Ebisu. Iruka dan lainnya tertawa kusam melihat wujud mereka yang mirip dengan Naruto di masa lalu... Satu bayangan melewati gerbang Konoha, mengakhiri perjalanan yang panjang dan telah tumbuh besar, Uzumaki Naruto sendiri! Pertempuran sengit antara teman Naruto dan organisasi misterius beranggotakan penjahat kelas S  Akatsuki telah dimulai!",
    genres: ["Action", "Adventure", "Comedy", ""]
  },
  {
    title: "Tensei Shitara Slime Datta-ken",
    src: "videos/onepiece.mp4",
    thumb: "thumbnails/Tensura.jpg",
    desc: "Luffy berlayar mencari harta karun legendaris One Piece.",
    genres: ["Action", "Comedy", "Adventure"]
  },
  {
    title: "Berserk",
    src: "videos/demon-slayer.mp4",
    thumb: "thumbnails/Berserk.jpg",
    desc: "Tanjiro berjuang membasmi iblis demi adiknya.",
    genres: ["Action", "Fantasy"]
  },
  {
    title: "Haikyuu!!",
    src: "videos/haikyuu.mp4",
    thumb: "thumbnails/haikyuu.jpg",
    desc: "Hinata mengejar impian menjadi pemain voli terbaik.",
    genres: ["Sports", "Drama"]
  },
  {
    title: "Spy x Family",
    src: "videos/spyx.mp4",
    thumb: "thumbnails/spy.jpeg",
    desc: "Keluarga palsu dengan rahasia masing-masing.",
    genres: ["Comedy", "Action"]
  },
  {
    title: "Tsukimichi",
    src: "videos/attack-on-titan.mp4",
    thumb: "thumbnails/tsukimichi.jpg",
    desc: "Manusia melawan Titan untuk bertahan hidup.",
    genres: ["Action", "Drama", "Fantasy"]
  },
  {
    title: "Horimiya",
    src: "videos/rezero.mp4",
    thumb: "thumbnails/Horimiya.jpg",
    desc: "Subaru kembali hidup setiap kali mati.",
    genres: ["Drama", "Fantasy"]
  },
  {
    title: "Howl Moving Castle",
    src: "videos/drstone.mp4",
    thumb: "thumbnails/howls.jpg",
    desc: "Senku membangun kembali dunia dengan sains.",
    genres: ["Adventure", "Comedy", "Fantasy"]
  },
  {
    title: "Kimetsu No Yaiba",
    src: "videos/fairytail.mp4",
    thumb: "thumbnails/kny.jpeg",
    desc: "Natsu dan kawan-kawan melawan guild jahat.",
    genres: ["Action", "Fantasy", "Comedy"]
  },
  {
    title: "Kono Oto Tomare",
    src: "videos/tokyo-ghoul.mp4",
    thumb: "thumbnails/kono.jpg",
    desc: "Kaneki hidup sebagai setengah ghoul.",
    genres: ["Action", "Drama", "Horror"]
  },
  {
    title: "Takopi",
    src: "videos/chainsaw.mp4",
    thumb: "thumbnails/Takopi.jpg",
    desc: "Denji bertarung melawan iblis dengan kekuatan Chainsaw.",
    genres: ["Action", "Horror"]
  },
  {
    title: "Black Clover",
    src: "videos/blackclover.mp4",
    thumb: "thumbnails/Black Clover.jpg",
    desc: "Dua anak yatim berjuang menjadi Kaisar Sihir.",
    genres: ["Action", "Fantasy"]
  },
  {
    title: "Bleach",
    src: "videos/bleach.mp4",
    thumb: "thumbnails/Bleach.jpg",
    desc: "Ichigo menjadi shinigami untuk melindungi manusia.",
    genres: ["Action", "Fantasy"]
  },
  {
    title: "The Wind Rises",
    src: "videos/jujutsu.mp4",
    thumb: "thumbnails/wind rises.jpg",
    desc: "Yuji Itadori melawan roh jahat dengan kekuatan Sukuna.",
    genres: ["Action", "Horror"]
  },
  {
    title: "High School DxD",
    src: "videos/mha.mp4",
    thumb: "thumbnails/dxd.jpeg",
    desc: "Izuku Midoriya bercita-cita menjadi pahlawan sejati.",
    genres: ["Action", "Comedy"]
  },
  {
    title: "Kimi No Nawa",
    src: "videos/mha.mp4",
    thumb: "thumbnails/kimino.jpeg",
    desc: "Izuku Midoriya bercita-cita menjadi pahlawan sejati.",
    genres: ["Action", "Comedy"]
  },
  {
    title: "Redo Of Healer",
    src: "videos/mha.mp4",
    thumb: "thumbnails/redo.jpeg",
    desc: "Izuku Midoriya bercita-cita menjadi pahlawan sejati.",
    genres: ["Action", "Comedy"]
  },
  {
    title: "Rokudenashi",
    src: "videos/mha.mp4",
    thumb: "thumbnails/rokuden.jpeg",
    desc: "Izuku Midoriya bercita-cita menjadi pahlawan sejati.",
    genres: ["Action", "Comedy"]
  }
];

// Render daftar anime
const grid = document.getElementById("animeGrid");

function renderAnimeList(filter = "all", search = "") {
  if (!grid) return;
  grid.innerHTML = "";

  const filtered = animeList.filter(a =>
    (filter === "all" || a.genres.map(g => g.toLowerCase()).includes(filter.toLowerCase())) &&
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  filtered.forEach(anime => {
    const card = document.createElement("div");
    card.className = "anime-card";
    const genreTags = anime.genres.map(g => `<span class="genre-tag">${g}</span>`).join(" ");
    card.innerHTML = `
      <img src="${anime.thumb}" alt="${anime.title}" class="anime-thumb">
      <h3 class="anime-title" data-src="${anime.src}" data-desc="${anime.desc}" data-thumb="${anime.thumb}">
        ${anime.title}
      </h3>
      <div class="genre-container">${genreTags}</div>
    `;
    grid.appendChild(card);
  });

  // Klik judul menuju halaman video
  document.querySelectorAll(".anime-title").forEach(title => {
    title.addEventListener("click", e => {
      const src = e.target.getAttribute("data-src");
      const desc = e.target.getAttribute("data-desc");
      const thumb = e.target.getAttribute("data-thumb");
      const name = e.target.textContent;
      window.location.href = `video.html?title=${encodeURIComponent(name)}&src=${encodeURIComponent(src)}&desc=${encodeURIComponent(desc)}&thumb=${encodeURIComponent(thumb)}`;
    });
  });
}

// Inisialisasi
if (grid) renderAnimeList();

const genreFilter = document.getElementById("genreFilter");
const searchInput = document.getElementById("searchInput");

if (genreFilter) {
  genreFilter.addEventListener("change", () => {
    renderAnimeList(genreFilter.value, searchInput.value);
  });
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    renderAnimeList(genreFilter.value, searchInput.value);
  });
}

