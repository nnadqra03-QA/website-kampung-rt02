export default function Home() {
  // Data statistik disesuaikan khusus berfokus untuk cakupan 1 RT (RT 02)
  const stats = [
    { value: "300+", label: "Penduduk" },
    { value: "70+", label: "Kepala Keluarga" },
    { value: "02", label: "Nomor RT (RW 09)" },
    { value: "2", label: "Sektor Pendidikan" },
  ];

  const natureAttractions = [
    {
      icon: "🌾",
      title: "Sawah Berundak",
      desc: "Keindahan lanskap persawahan terasering hijau subur khas Banarajaya dengan latar megah Perbukitan."
    },
    {
      icon: "🏞️",
      title: "Lembah Banara",
      desc: "Pesona hamparan perbukitan hijau dan udara sejuk perbukitan yang mengelilingi seluruh pemukiman warga RT 02."
    },
    {
      icon: "🌊",
      title: "Aliran Sungai",
      desc: "Gemercik air sungai pegunungan yang jernih, berbatu alami, dan sejuk yang mengalir di sepanjang batas wilayah kampung."
    },
    {
      icon: "🌅",
      title: "Sunrise Lereng Gunung",
      desc: "Titik pandang terbaik di sudut RT 02 untuk menikmati pesona matahari terbit di balik kabut tipis pedesaan."
    }
  ];

  const news = [
    {
      title: "Mata Pencaharian utama Kampung Banarajaya",
      desc: "Kampung Banarajaya merupakan kawasan pedesaan di Kabupaten Bogor yang berada di antara hamparan pegunungan hijau. Sebagian besar masyarakatnya menggantungkan hidup pada sektor pertanian dan peternakan, memanfaatkan kesuburan tanah serta kekayaan alam yang melimpah. Aktivitas bertani di sawah dan kebun, serta beternak sebagai sumber penghasilan utama, menjadi bagian tak terpisahkan dari kehidupan sehari-hari warga. Suasana yang asri, udara yang sejuk, dan semangat gotong royong menjadikan Kampung Banarajaya sebagai kampung yang harmonis, produktif, dan kaya akan potensi alam..",
    },
    {
      title: "Potret Pendidikan Masyarakat",
      desc: "Pendidikan di Kampung Banarajaya masih menghadapi berbagai tantangan. Sebagian besar masyarakat menempuh pendidikan hingga tingkat SD dan SMA, sementara jumlah warga yang melanjutkan ke perguruan tinggi masih relatif sedikit. Kondisi ini dipengaruhi oleh berbagai faktor, seperti kondisi ekonomi, akses pendidikan, dan pandangan masyarakat yang lebih mengutamakan bekerja di sektor pertanian dan peternakan. Meski demikian, kesadaran akan pentingnya pendidikan terus ditingkatkan sebagai upaya menciptakan generasi yang lebih maju dan berdaya saing.",
    },
    {
      title: "Kehidupan Sosial dan Budaya Masyarakat",
      desc: "Masyarakat Kampung Banarajaya dikenal memiliki hubungan sosial yang erat dan penuh kekeluargaan. Nilai-nilai kebersamaan masih dijaga dengan baik dalam kehidupan sehari-hari. Ketika berpapasan, warga saling menyapa dan menjalin komunikasi yang hangat. Sikap ramah juga terlihat dalam cara masyarakat menyambut tamu, baik yang berasal dari dalam maupun luar daerah, sehingga setiap pendatang dapat merasakan suasana yang nyaman dan bersahabat.\n\nDalam aspek budaya, masyarakat Banarajaya masih melestarikan berbagai tradisi yang diwariskan secara turun-temurun. Pada bulan Rabiul Awal dan Rajab, warga secara rutin mengadakan kegiatan doa bersama dan makan bersama sebagai bentuk rasa syukur serta mempererat tali silaturahmi. Tradisi kebersamaan juga sangat terasa pada momen Hari Raya Idulfitri, di mana masyarakat saling mengunjungi rumah satu sama lain untuk memperkuat hubungan kekeluargaan dan persaudaraan.\n\nDi sisi lain, kesadaran masyarakat terhadap pendidikan dan pemahaman keagamaan masih menjadi tantangan yang perlu mendapat perhatian. Partisipasi masyarakat dalam kegiatan ibadah berjamaah di beberapa tempat ibadah masih belum optimal. Oleh karena itu, diperlukan upaya bersama dari tokoh masyarakat, tokoh agama, dan generasi muda untuk meningkatkan pemahaman keagamaan serta memperkuat peran tempat ibadah sebagai pusat pembinaan masyarakat.",
    },
  ];

   return (
    <main className="bg-slate-950 text-white overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-red-900/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-xl text-amber-300">
            Kampungku, Kampung Banarajaya
          </h1>
          <div className="hidden md:flex gap-6">
            <a href="#beranda" className="hover:text-amber-300 transition">Beranda</a>
            <a href="#profil" className="hover:text-amber-300 transition">Profil</a>
            <a href="#pesona-alam" className="hover:text-amber-300 transition">Pesona Alam</a>
            <a href="#Sekilas Informasi" className="hover:text-amber-300 transition">Potret</a>
            <a href="#galeri" className="hover:text-amber-300 transition">Galeri</a>
          </div>
        </div>
      </nav>

      {/* HERO - TEMA INDONESIA MERAH PUTIH + BATIK */}
      <section id="beranda" className="relative min-h-screen overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #7f1d1d 0%, #1e293b 100%)' // Merah tua -> Slate
        }}
      >
        {/* PATTERN BATIK HALUS */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}>
        </div>
        {/* LAPISAN GELAP BIAR TULISAN JELAS */}
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex items-center justify-center min-h-screen px-6">
          <div className="max-w-4xl text-center bg-white/10 backdrop-blur-lg border-white/20 p-10 rounded-3xl">
            <h1 className="text-5xl md:text-7xl font-bold text-amber-300">RT 02 Kampung Banarajaya</h1>
            <p className="mt-6 text-lg md:text-xl text-slate-200">Harmoni di kaki Gunung Salak. RT 02, Rumah kita, Surga kecil di lereng Pamijahan.</p>
            <div className="mt-8 flex-wrap justify-center gap-4">
              <a href="#pesona-alam" className="bg-amber-300 text-black px-8 py-3 rounded-xl font-bold hover:scale-105 transition inline-block">Jelajahi</a>
              <a href="#profil" className="border border-white px-8 py-3 rounded-xl hover:bg-white/10 transition inline-block">Profil Kampung</a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-slate-950 rounded-t-[100px]" />
      </section>

      {/* PROFIL */}
      <section id="profil" className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="h-96 rounded-3xl overflow-hidden">
            <img src="/test.jpg.jpeg" alt="Profil Banarajaya" className="w-full h-full object-cover"/>
          </div>
          <div>
            <h2 className="text-4xl font-bold text-amber-300 mb-6">Profil Kampung</h2>
            <p className="text-slate-300 leading-8">Kampung Banarajaya atau Banara Jaya, merupakan kampung bagian dari Desa Cibunian terletak di Kecamatan Pamijahan, Kabupaten Bogor, Jawa Barat. Kawasan di kaki Gunung Salak ini berudara sejuk dan didominasi oleh bentang alam pegunungan, lembah, persawahan terasering, serta sektor perekonomian warga yang mengandalkan pertanian dan peternakan. Halaman website ini secara khusus membahas wilayah RT 02, yang menjadi bagian dari Kampung Banarajaya dengan karakteristik alam dan sosial kemasyarakatan yang unik.</p>
          </div>
        </div>
      </section>

      {/* STATISTIK */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-center text-4xl font-bold mb-12">Statistik Wilayah RT 02</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((item, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-md border-white/10 rounded-3xl p-8 text-center hover:-translate-y-2 transition">
                <h3 className="text-4xl font-bold text-amber-300">{item.value}</h3>
                <p className="mt-2 text-slate-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PESONA ALAM */}
      <section id="pesona-alam" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-4xl font-bold mb-4">Pesona Alam RT 02</h2>
          <p className="text-center text-slate-400 mb-12 max-w-xl mx-auto">Eksplorasi keindahan visual dan potensi bentang alam alami di lingkungan sekitar Kampung Banarajaya.</p>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {natureAttractions.map((item, index) => (
              <div key={index} className="bg-white/10 border-white/5 rounded-3xl p-6 text-center hover:bg-white/20 transition flex-col items-center justify-start">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-amber-300 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POTRET */}
      <section id="potret" className="bg-slate-900 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-4xl font-bold mb-12">Potret Kampung</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <div key={index} className="bg-white/10 rounded-3xl overflow-hidden flex-col p-6">
                <h3 className="text-xl font-bold text-amber-300 mb-3">{item.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

     {/* GALERI RT 02 - 6 KOTAK LANGSUNG PAKE */}
      <section id="galeri" className="py-24 px-6 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-4xl font-bold mb-4">Galeri RT 02</h2>
          <p className="text-center text-slate-400 mb-12 max-w-xl mx-auto">Momen, kegiatan, dan keindahan visual dari sudut-sudut Kampung Banarajaya.</p>
          
          {(() => {
            // 1. ISI 6 FOTO KAMU DI SINI AJA
            const galleryImages = [
              { 
                src: "/hero-sawah.jpg.jpeg", // <- Ganti nama file foto sawah kamu
                alt: "Sawah Terasering RT 02", 
                title: "Sawah Terasering", 
                desc: "Keindahan sawah berundak di kaki Gunung Salak, sumber kehidupan warga RT 02." 
              },
              { 
                src: "/foto-pohon.jpeg", // <- Ganti nama file foto pohon kamu
                alt: "Suasana Perbukitan RT 02", 
                title: "Perbukitan Banarajaya", 
                desc: "Jalan kampung yang menanjak dan kondisi jalan yang sangat memperhatinkan." 
              },
              { 
                src: "/jalan-kampung..jpeg", // <- Ganti nama file foto jalan kamu
                alt: "Suasana Jalan Kampung RT 02", 
                title: "Jalan Warga", 
                desc: "Lahan hijau dan pohon rindang yang menjadi peneduh alami di wilayah RT 02." 
              },
              { 
                src: "/masjid.jpeg.jpeg", // <- Ganti nama file foto masjid kamu
                alt: "Masjid RT 02", 
                title: "Pusat Ibadah", 
                desc: "Masjid sebagai pusat kegiatan keagamaan RT 02." 
              },
              { 
                src: "/warung-warga.jpeg.jpeg", // <- Ganti nama file foto warung kamu
                alt: "Warung Warga RT 02", 
                title: "Warung Kampung", 
                desc: "Kehangatan warga berkumpul di warung sederhana khas Banarajaya." 
              },
              { 
                src: "/rumah-lereng.jpg.jpeg", // <- Ganti nama file foto rumah kamu
                alt: "Rumah Warga RT 02", 
                title: "Rumah di Lereng", 
                desc: "Rumah-rumah warga dengan latar belakang hutan lebat Perbukitan." 
              },
            ];

            // 2. KODE TAMPILANNYA - UDAH GAK USAH DIUBAH
            return (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {galleryImages.map((item, index) => (
                  <div key={index} className="group">
                    <div className="aspect-square rounded-2xl overflow-hidden mb-3 shadow-lg shadow-black/20">
                      <img src={item.src} alt={item.alt} className="w-full h-full object-cover group-hover:scale-110 transition duration-300"/>
                    </div>
                    <h3 className="font-bold text-white text-lg">{item.title}</h3>
                    <p className="text-sm text-slate-400 mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-red-950/40 border-t border-white/10 py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* KOLOM 1: INFO JALAN / KONTAK */}
          <div>
            <h3 className="text-2xl font-bold text-amber-300 mb-4">Kontak & Lokasi</h3>
            <div className="space-y-2 text-slate-300">
              <p><span className="font-bold">Alamat:</span> Jalan Kampung Banarajaya, RT 02/RW 09, Desa Cibunian </p>
              <p><span className="font-bold">Kecamatan:</span> Kecamatan Pamijahan, Kabupaten Bogor, Jawa Barat 16640</p>
              <p><span className="font-bold">link Lokasi:</span> https://share.google/5vKCFG8tcKLX4hA98 </p>
            </div>
          </div>

          {/* KOLOM 2: PENULIS WEBSITE + LINK IG */}
          <div className="flex items-center gap-6 bg-white/5 p-6 rounded-2xl border-white/10">
            <img
              src="/foto-kamu.jpg.jpeg" // ⬅️ GANTI INI: FOTO KAMU
              alt="Penulis Website"
              className="w-24 h-24 rounded-full object-cover border-2 border-amber-300"
            />
            <div>
              <p className="text-lg font-semibold text-white">Nadia Q.A </p> {/* ⬅️ GANTI INI: NAMA */}
              <p className="text-sm text-slate-400">Warga RT 02 | Pengembang Website</p>

              {/* LINK IG */}
              <a
                href="https://instagram.com/Nnadhya03" // ⬅️ GANTI INI: LINK IG
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 text-sm text-amber-300 hover:underline"
              >
                @Nnadhya03 {/* ⬅️ GANTI INI: USERNAME IG */}
              </a>

              <p className="text-xs text-slate-500 mt-2">© 2026 RT 02 Banarajaya</p>
            </div>
          </div>

        </div>
      </footer>

    </main>
  );
}