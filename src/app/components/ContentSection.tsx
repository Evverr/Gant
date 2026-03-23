export function ContentSection() {
  return (
    <section className="relative w-full bg-white py-20 sm:py-32 lg:py-40">
      {/* Decorative Background Image - Mobile Hidden */}
      <div 
        className="absolute -bottom-32 -left-96 w-[1562px] h-[1041px] opacity-10 pointer-events-none hidden xl:block"
        aria-hidden="true"
      >
        <img 
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1562' height='1041'%3E%3C/svg%3E" 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-12 text-center">
        <h2 className="font-['Fjord_One'] text-4xl sm:text-5xl lg:text-7xl text-[#1443c6] mb-12 sm:mb-16">
          Fjord title
        </h2>
        
        <div className="font-['Cormorant_Infant'] font-semibold text-lg sm:text-xl lg:text-[26px] text-black leading-relaxed space-y-3 max-w-3xl mx-auto">
          <p>Одеколон — это не просто аромат, а целая история, заключённая во флаконе.</p>
          <p>Его свежие ноты способны пробуждать воспоминания и эмоции.</p>
          <p>Слово «одеколон» происходит от города Кёльн, где он был впервые создан.</p>
          <p>Лёгкий цитрусовый аккорд делает его универсальным и освежающим.</p>
          <p>Он часто ассоциируется с чистотой и утренней прохладой.</p>
          <p>Несмотря на простоту, хороший одеколон требует тонкого баланса компонентов.</p>
          <p>В его составе можно встретить бергамот, лимон, нероли и розмарин.</p>
        </div>
      </div>
    </section>
  );
}
