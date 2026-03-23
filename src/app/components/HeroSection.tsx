import imgImage2 from "figma:asset/54346934d2917e9737b037afceaa3d788b048ba8.png";
import { Button } from "./Button";

export function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Gradient Background */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{ 
          backgroundImage: "linear-gradient(193.299deg, rgb(255, 210, 210) 15.394%, rgb(169, 195, 255) 86.912%)" 
        }} 
      />
      
      {/* Decorative Background Images */}
      <div 
        className="absolute -top-32 left-16 w-[1562px] h-[1041px] opacity-10 pointer-events-none hidden lg:block"
        aria-hidden="true"
      >
        <img 
          src={imgImage2} 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pt-16 sm:pt-24 lg:pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <h1 className="font-['Fjord_One'] text-5xl sm:text-6xl lg:text-7xl text-black">
              Fjord title
            </h1>
            
            <div className="font-['Cormorant_Infant'] font-semibold text-xl sm:text-2xl lg:text-[26px] text-black leading-relaxed space-y-2 max-w-2xl">
              <p>Одеколон — это не просто аромат, а целая история, заключённая во флаконе.</p>
              <p>Его свежие ноты способны пробуждать воспоминания и эмоции.</p>
              <p>Слово «одеколон» происходит от города Кёльн, где он был впервые создан.</p>
              <p>Лёгкий цитрусовый аккорд делает его универсальным и освежающим.</p>
              <p>Он часто ассоциируется с чистотой и утренней прохладой.</p>
              <p>Несмотря на простоту, хороший одеколон требует тонкого баланса компонентов.</p>
              <p>В его составе можно встретить бергамот, лимон, нероли и розмарин.</p>
            </div>
            
            <div className="pt-4">
              <Button>Кнопка</Button>
            </div>
          </div>
          
          {/* Dumbbell Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg">
              <img 
                src={imgImage2} 
                alt="Decorative 3D dumbbell"
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
