export default function Home() {
  const members = [
    {
      name: "RM",
      role: "Leader & Rapper",
      emoji: "🎤",
      image: "/Kim-Namjoon-2.jpg",
    },
    {
      name: "Jin",
      role: "Vocalist",
      emoji: "✨",
      image: "/licensed-image.jpg",
    },
    {
      name: "SUGA",
      role: "Rapper & Producer",
      emoji: "🔥",
      image: "/HD-wallpaper-suga-bts.jpg",
    },
    {
      name: "j-hope",
      role: "Dancer & Rapper",
      emoji: "🕺",
      image:
        "/J-Hope_at_the_2022_Fact_Music_Awards_on_October_8,_2022_(cropped).jpg",
    },
    {
      name: "Jimin",
      role: "Main Dancer",
      emoji: "💜",
      image:
        "/Jimin_on_the_way_to_SBS_Radio,_31_March_2023_(2).jpg",
    },
    {
      name: "V",
      role: "Vocalist",
      emoji: "🎶",
      image: "/kim-taehyung-1880436.jpg",
    },
    {
      name: "Jungkook",
      role: "Main Vocalist",
      emoji: "⭐",
      image: "/jungkook-bts-red.jpg",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <h1 className="text-2xl font-black tracking-widest text-purple-400">
            BTS
          </h1>

          <div className="hidden md:flex gap-8 text-zinc-300">
            <a href="#about" className="hover:text-purple-400 transition">
              About
            </a>

            <a href="#members" className="hover:text-purple-400 transition">
              Members
            </a>

            <a href="#music" className="hover:text-purple-400 transition">
              Music
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">

        {/* GIF FONDO */}
        <img
          src="/bts-bg.gif"
          alt="BTS Background"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/70" />

        {/* GLOW */}
        <div className="absolute w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl animate-pulse" />

        <p className="uppercase tracking-[0.5em] text-purple-300 mb-6 z-10">
          Welcome ARMY
        </p>

        <h1 className="text-7xl md:text-9xl font-black z-10 bg-gradient-to-r from-white via-purple-300 to-fuchsia-500 text-transparent bg-clip-text">
          BTS
        </h1>

        <p className="mt-8 text-xl text-zinc-300 max-w-2xl z-10 leading-8">
          Una experiencia visual dedicada al fenómeno mundial del K-Pop.
        </p>

        <div className="flex gap-4 mt-10 z-10">
          <button className="bg-purple-600 hover:bg-purple-500 px-8 py-4 rounded-2xl font-bold transition hover:scale-105 shadow-2xl shadow-purple-500/30">
            Explorar
          </button>

          <button className="border border-white/20 hover:border-purple-400 px-8 py-4 rounded-2xl font-bold transition">
            ARMY
          </button>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="max-w-6xl mx-auto px-6 py-28"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-black mb-8">
              ¿Quiénes son BTS?
            </h2>

            <p className="text-zinc-300 text-lg leading-9">
              BTS revolucionó la música global combinando hip-hop, pop,
              coreografías impresionantes y mensajes positivos sobre sueños,
              autoestima y crecimiento personal.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[2rem] p-10 backdrop-blur-xl shadow-2xl hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold mb-8 text-purple-300">
              Datos rápidos
            </h3>

            <div className="space-y-5 text-zinc-300 text-lg">
              <p>🎵 Debut: 2013</p>
              <p>🌍 Fandom: ARMY</p>
              <p>🏆 Premios internacionales</p>
              <p>🎤 Géneros: Pop, Hip-Hop y R&B</p>
            </div>
          </div>
        </div>
      </section>

      {/* MEMBERS */}
      <section
        id="members"
        className="max-w-7xl mx-auto px-6 py-28"
      >
        <div className="text-center mb-20">
          <h2 className="text-6xl font-black">
            Integrantes
          </h2>

          <p className="text-zinc-400 mt-6 text-xl">
            Conoce a los miembros de BTS.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {members.map((member) => (
            <div
              key={member.name}
              className="group bg-white/5 border border-white/10 rounded-[2rem] p-8 hover:-translate-y-3 transition duration-300 backdrop-blur-xl shadow-2xl overflow-hidden"
            >
              <div className="relative overflow-hidden rounded-3xl mb-8 group-hover:scale-105 transition duration-300">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-72 w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                <div className="absolute bottom-4 right-4 text-5xl">
                  {member.emoji}
                </div>
              </div>

              <h3 className="text-3xl font-black">
                {member.name}
              </h3>

              <p className="text-purple-300 mt-4 text-lg">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* MUSIC */}
      <section
        id="music"
        className="max-w-6xl mx-auto px-6 py-28"
      >
        <div className="bg-gradient-to-r from-purple-700 via-fuchsia-700 to-pink-600 rounded-[3rem] p-14 text-center shadow-2xl relative overflow-hidden">

          <div className="absolute inset-0 bg-white/10 backdrop-blur-xl" />

          <div className="relative z-10">
            <p className="uppercase tracking-[0.4em] text-purple-100 mb-6">
              Music & Inspiration
            </p>

            <h2 className="text-6xl font-black mb-8">
              Love Yourself
            </h2>

            <p className="max-w-3xl mx-auto text-lg leading-9 text-purple-100">
              BTS ha inspirado a millones de personas alrededor del mundo con
              mensajes sobre autoestima, sueños y perseverancia.
            </p>

            <a
              href="https://open.spotify.com/artist/3Nrfpe0tUJi4K4DXYWgMUX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-10 bg-white text-black px-10 py-5 rounded-2xl font-black hover:scale-105 transition"
            >
              Escuchar en Spotify
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 text-center text-zinc-500">
        <p>Fan Page creada con Next.js + Tailwind CSS 💜</p>
      </footer>
    </main>
  );
}