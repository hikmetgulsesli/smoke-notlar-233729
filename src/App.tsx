function App() {
  return (
    <div className="min-h-screen bg-background text-on-surface font-body antialiased flex flex-col">
      <header className="docked full-width top-0 sticky z-50 bg-surface/80 dark:bg-[#1a1c1e]/80 backdrop-blur-xl shadow-[0_8px_24px_rgba(44,52,55,0.06)] hidden md:block">
        <div className="flex items-center justify-between px-6 py-4 w-full max-w-7xl mx-auto">
          <div className="text-2xl font-bold text-on-background tracking-tighter font-headline">
            smoke-notlar
          </div>
          <div className="flex items-center space-x-2">
            <button
              aria-label="Ayarlar"
              className="p-2 rounded-full hover:bg-surface-container-low transition-colors scale-95 active:scale-90 transition-transform text-on-surface/60"
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>settings</span>
            </button>
            <button
              aria-label="Profil"
              className="p-2 rounded-full hover:bg-surface-container-low transition-colors scale-95 active:scale-90 transition-transform text-on-surface/60"
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>account_circle</span>
            </button>
          </div>
        </div>
      </header>
      <main className="flex-grow w-full max-w-5xl mx-auto px-6 pt-12 pb-32 md:pb-24">
        <section className="bg-surface-container-low rounded-xl p-8 mb-16">
          <h2 className="font-display text-2xl tracking-tight text-on-surface mb-6">Yeni Not</h2>
          <form className="space-y-6">
            <div>
              <input
                className="w-full bg-surface-container-highest border-0 rounded p-4 font-headline text-lg text-on-surface placeholder:text-on-surface-variant focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 transition-all shadow-none"
                placeholder="Başlık"
                type="text"
              />
            </div>
            <div>
              <textarea
                className="w-full bg-surface-container-highest border-0 rounded p-4 font-body text-base text-on-surface placeholder:text-on-surface-variant focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 transition-all shadow-none resize-none"
                placeholder="Ne düşünüyorsun?"
                rows={4}
              />
            </div>
            <div className="flex justify-end">
              <button
                className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-8 py-3 rounded font-label font-medium tracking-wide shadow-[0_8px_24px_rgba(78,69,228,0.15)] hover:shadow-[0_8px_24px_rgba(78,69,228,0.25)] transition-shadow"
                type="button"
              >
                Ekle
              </button>
            </div>
          </form>
        </section>
        <div className="flex items-center gap-4 mb-10 overflow-x-auto pb-2 scrollbar-hide">
          <button className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-label text-sm whitespace-nowrap">
            Tümü
          </button>
          <button className="bg-secondary-container text-on-secondary-container px-6 py-2.5 rounded-full font-label text-sm whitespace-nowrap hover:bg-secondary-fixed transition-colors">
            Aktif
          </button>
          <button className="bg-secondary-container text-on-secondary-container px-6 py-2.5 rounded-full font-label text-sm whitespace-nowrap hover:bg-secondary-fixed transition-colors">
            Tamamlandı
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <article className="bg-surface-container-lowest rounded-md p-8 flex flex-col min-h-[240px] shadow-[0_4px_24px_rgba(44,52,55,0.02)] transition-transform hover:-translate-y-1">
            <h3 className="font-headline text-xl text-on-surface mb-4">Tasarım Sistemi Toplantısı</h3>
            <p className="font-body text-on-surface-variant leading-relaxed flex-grow">
              Ethereal Archive konsepti üzerine konuşulacak. Asimetri ve boşluk kullanımı kritik. Renk paletindeki geçişler gözden geçirilecek.
            </p>
            <div className="mt-8 flex items-center justify-between">
              <span className="text-sm text-on-surface-variant/70 font-label">Bugün, 14:30</span>
              <button
                aria-label="Daha fazla"
                className="text-outline-variant hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>more_horiz</span>
              </button>
            </div>
          </article>
        </div>
      </main>
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 z-50 rounded-t-2xl bg-surface/90 dark:bg-[#1a1c1e]/90 backdrop-blur-2xl shadow-[0_-4px_20px_rgba(44,52,55,0.04)]">
        <div className="flex flex-col items-center justify-center bg-indigo-50 dark:bg-indigo-950/30 text-primary rounded-xl px-4 py-1 active:scale-90 transition-transform duration-200">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>description</span>
          <span className="font-label text-[10px] font-medium uppercase tracking-widest mt-1">Notlar</span>
        </div>
        <div className="flex flex-col items-center justify-center text-on-surface/50 dark:text-[#e1e2e5]/50 hover:text-primary transition-all active:scale-90 transition-transform duration-200 px-4 py-1">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>search</span>
          <span className="font-label text-[10px] font-medium uppercase tracking-widest mt-1">Ara</span>
        </div>
        <div className="flex flex-col items-center justify-center text-on-surface/50 dark:text-[#e1e2e5]/50 hover:text-primary transition-all active:scale-90 transition-transform duration-200 px-4 py-1">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>inventory_2</span>
          <span className="font-label text-[10px] font-medium uppercase tracking-widest mt-1">Arşiv</span>
        </div>
        <div className="flex flex-col items-center justify-center text-on-surface/50 dark:text-[#e1e2e5]/50 hover:text-primary transition-all active:scale-90 transition-transform duration-200 px-4 py-1">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>person</span>
          <span className="font-label text-[10px] font-medium uppercase tracking-widest mt-1">Profil</span>
        </div>
      </nav>
    </div>
  )
}

export default App
