import { useState, useEffect, useRef } from "react";

const WA_BASE = "https://w.app/p5b20h";

function waLink(msg: string) {
  return `${WA_BASE}?text=${encodeURIComponent(msg)}`;
}

const WA_LINKS = {
  one: waLink("Olá, quero comprar 1 unidade do Amazolé"),
  two: waLink("Olá, quero comprar 2 unidades do Amazolé (mais vendido)"),
  three: waLink("Olá, quero comprar 3 unidades do Amazolé (máxima economia)"),
  general: waLink("Olá, quero eliminar minhas manchas com o Amazolé"),
};

const testimonials = [
  {
    name: "Mariana S.",
    city: "São Paulo, SP",
    text: "Em 15 dias minha pele já estava muito mais clara! As manchas da axila sumiram completamente.",
    stars: 5,
  },
  {
    name: "Fernanda C.",
    city: "Rio de Janeiro, RJ",
    text: "Usei por 15 dias e os resultados foram incríveis! As marcas de acne clarearam bastante.",
    stars: 5,
  },
  {
    name: "Juliana M.",
    city: "Belo Horizonte, MG",
    text: "Tentei vários produtos para melasma. O Amazolé foi o único que realmente funcionou!",
    stars: 5,
  },
  {
    name: "Ana Paula R.",
    city: "Curitiba, PR",
    text: "Comprei 2 unidades. A entrega foi rápida e o pagamento só na entrega me deu muita segurança.",
    stars: 5,
  },
  {
    name: "Camila T.",
    city: "Fortaleza, CE",
    text: "Em menos de 1 mês meu tom de pele ficou muito mais uniforme. Produto maravilhoso!",
    stars: 5,
  },
];

const faqs = [
  {
    q: "Funciona para melasma?",
    a: "Sim! O Amazolé foi desenvolvido especialmente para tratar melasma, manchas escuras e marcas de acne. Sua fórmula avançada age diretamente na melanina.",
  },
  {
    q: "Em quanto tempo vejo resultados?",
    a: "A maioria dos clientes vê resultados em 2 a 4 semanas. Para manchas mais intensas, o tratamento completo leva de 4 a 8 semanas.",
  },
  {
    q: "Como funciona o pagamento?",
    a: "Você só paga quando o produto chegar na sua casa! Trabalhamos com pagamento na entrega (dinheiro ou maquininha). Zero risco para você.",
  },
  {
    q: "Posso usar em qualquer região?",
    a: "Sim! Funciona na face, axila, virilha, joelhos, cotovelos e qualquer área com manchas.",
  },
  {
    q: "Tem garantia?",
    a: "Sim! Se não ficar satisfeita, devolvemos seu dinheiro. Sua satisfação é nossa prioridade.",
  },
];

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            // Optional: stop observing after reveal
            // observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1 justify-center md:justify-start">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-brand-gold fill-brand-gold" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-brand-rose flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function CTAButton({
  href,
  children,
  variant = "primary",
  className = "",
  pulse = false,
  scrollTo,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "white";
  className?: string;
  pulse?: boolean;
  scrollTo?: string;
}) {
  let colors = "";
  if (variant === "primary") {
    colors = "bg-brand-rose text-white hover:bg-brand-rose-dark shadow-xl hover:shadow-2xl";
  } else if (variant === "secondary") {
    colors = "bg-brand-gold text-white hover:bg-yellow-600 shadow-lg";
  } else if (variant === "white") {
    colors = "bg-white text-brand-rose hover:bg-gray-50 shadow-xl";
  }

  const pulseClass = pulse ? "cta-pulse" : "";
  const baseClass = `inline-flex items-center justify-center text-center font-sans font-bold rounded-full px-8 py-4 text-sm md:text-base uppercase tracking-wider transition-all duration-300 active:scale-95 cursor-pointer ${colors} ${pulseClass} ${className}`;

  if (scrollTo) {
    return (
      <button
        onClick={(e) => {
          e.preventDefault();
          const el = document.getElementById(scrollTo);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
        className={baseClass}
      >
        {children}
      </button>
    );
  }

  function trackLead() {
    if (typeof window !== "undefined" && typeof (window as any).fbq === "function") {
      (window as any).fbq("track", "Lead");
    }
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackLead}
      className={baseClass}
    >
      {children}
    </a>
  );
}

function FAQItem({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-brand-pink/60 bg-white rounded-3xl overflow-hidden hover-lift shadow-sm">
      <button
        className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-serif font-semibold text-gray-900 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span className="text-lg md:text-xl">{q}</span>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${open ? 'bg-brand-rose text-white' : 'bg-brand-beige text-brand-rose'}`}>
          <span className="text-xl font-light leading-none relative top-[-1px]">{open ? "−" : "+"}</span>
        </div>
      </button>
      <div
        className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-48 pb-5 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-gray-600 font-sans leading-relaxed text-sm md:text-base">
          {a}
        </p>
      </div>
    </div>
  );
}

export default function Landing() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-brand-beige font-sans selection:bg-brand-rose selection:text-white">
      {/* 1. TOP URGENCY BANNER */}
      <div className="bg-brand-rose text-white text-center py-2 px-4 text-xs md:text-sm font-semibold tracking-wide flex items-center justify-center gap-2 relative z-50">
        <span className="animate-pulse">🔥</span> OFERTA ESPECIAL — Pague somente na entrega! Últimas unidades disponíveis!
      </div>

      {/* 2. HEADER */}
      <header className="glass-effect sticky top-0 z-40 border-b border-brand-pink/50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/product.jpg" alt="Amazolé Thumbnail" className="w-9 h-9 rounded-full object-cover shadow-sm border border-brand-pink" />
            <span className="text-2xl font-serif font-bold text-brand-rose tracking-tight">AmazoLé</span>
          </div>
          <a href="#oferta" className="text-sm font-bold text-gray-800 hover:text-brand-rose transition-colors hidden md:block">
            COMPRAR AGORA
          </a>
        </div>
      </header>

      {/* 3. HERO SECTION */}
      <section className="relative overflow-hidden pt-10 pb-16 md:pt-20 md:pb-24 px-4 bg-gradient-to-b from-white to-brand-beige">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-brand-pink/40 blur-3xl opacity-60"></div>
          <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-brand-gold/10 blur-3xl opacity-50"></div>
        </div>

        <div className="max-w-5xl mx-auto relative z-10 grid md:grid-cols-2 gap-10 items-center">
          <div className="text-center md:text-left order-2 md:order-1 reveal">
            <div className="inline-block bg-brand-pink text-brand-rose font-bold text-xs uppercase tracking-widest rounded-full px-4 py-1.5 mb-6 shadow-sm border border-white">
              A Revolução do Skincare
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-900 leading-[1.1] mb-6">
              Elimine Manchas da Pele e Recupere Sua Autoestima em <span className="text-brand-rose italic pr-2">Poucas Semanas</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed font-light">
              O poder do Amazolé para clarear manchas, melasma e marcas de acne sem procedimentos caros ou invasivos.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-8">
              <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full text-xs font-medium text-gray-700 shadow-sm border border-brand-pink/50">
                <CheckIcon /> Dermatologicamente testado
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full text-xs font-medium text-gray-700 shadow-sm border border-brand-pink/50">
                <CheckIcon /> Seguro para todos os tipos de pele
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full text-xs font-medium text-gray-700 shadow-sm border border-brand-pink/50">
                <CheckIcon /> Resultados comprovados
              </span>
            </div>

            <div className="bg-white/80 backdrop-blur border-2 border-green-500/30 rounded-3xl p-5 mb-8 shadow-lg relative overflow-hidden transform transition-transform hover:scale-[1.02]">
              <div className="absolute top-0 right-0 w-16 h-16 bg-green-100 rounded-bl-full -z-10"></div>
              <div className="flex items-center gap-4 text-left">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🛡️</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-base md:text-lg">Pagamento somente na entrega</h3>
                  <p className="text-sm text-gray-600">Você só paga quando receber em mãos.</p>
                </div>
              </div>
            </div>

            <CTAButton scrollTo="oferta" pulse className="w-full md:w-auto text-sm py-5 px-10">
              QUERO ELIMINAR MINHAS MANCHAS AGORA
            </CTAButton>
            <p className="text-xs text-gray-500 mt-3 text-center md:text-left">
              Veja as ofertas disponíveis abaixo
            </p>
          </div>

          <div className="order-1 md:order-2 reveal delay-200 relative flex justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-rose/20 to-transparent rounded-[3rem] transform rotate-3 scale-105 -z-10"></div>
            <img
              src="/product.jpg"
              alt="Amazolé Produto"
              className="w-[80%] md:w-[90%] max-w-md rounded-[3rem] shadow-2xl object-cover animate-float border-4 border-white"
            />
          </div>
        </div>
      </section>

      {/* 4. SOCIAL PROOF */}
      <section className="py-20 px-4 bg-white relative">
        <div className="max-w-6xl mx-auto text-center reveal">
          <div className="inline-flex items-center gap-2 bg-brand-rose text-white text-sm font-bold uppercase tracking-wider rounded-full px-6 py-2.5 mb-10 shadow-lg shadow-brand-rose/20">
            <span className="text-brand-gold text-lg">★</span> + de 1.000 clientes satisfeitos
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {testimonials.map((t, i) => (
              <div key={i} className={`bg-brand-beige/30 p-8 rounded-3xl border border-brand-pink/50 hover-lift reveal delay-${(i % 3) * 100}`}>
                <Stars count={t.stars} />
                <p className="text-gray-800 mt-4 mb-6 font-serif text-lg leading-relaxed italic">"{t.text}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-rose to-brand-gold flex items-center justify-center text-white font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">{t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BEFORE/AFTER SECTION */}
      <section className="py-20 px-4 bg-brand-beige">
        <div className="max-w-4xl mx-auto text-center reveal">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Resultados Reais de Clientes</h2>
          <p className="text-brand-rose font-medium text-lg mb-12">Resultados visíveis em apenas 2 semanas!</p>
          
          <div className="bg-white p-4 md:p-6 rounded-[2.5rem] shadow-xl inline-block relative hover-lift">
            <div className="absolute -top-5 -right-5 bg-brand-gold text-white font-bold rounded-full w-20 h-20 flex items-center justify-center shadow-lg transform rotate-12 z-10 border-4 border-white text-sm text-center leading-tight">
              Efeito<br/>Rápido
            </div>
            <img
              src="/before-after.jpg"
              alt="Antes e Depois Amazolé"
              className="w-full max-w-2xl mx-auto rounded-[1.5rem] md:rounded-[2rem] object-cover"
            />
            <p className="text-gray-500 font-medium mt-4 text-sm md:text-base uppercase tracking-widest">
              Axila — 15 dias de uso
            </p>
          </div>
        </div>
      </section>

      {/* 6. BENEFITS */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto reveal">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">A excelência em cada detalhe</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Desenvolvido com tecnologia avançada para entregar resultados profissionais no conforto da sua casa.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: "✨", title: "Clareia manchas escuras", desc: "Ação profunda nas áreas hiperpigmentadas." },
              { icon: "🌿", title: "Reduz marcas de acne", desc: "Suaviza texturas e uniformiza a pele." },
              { icon: "🎯", title: "Uniformiza o tom da pele", desc: "Devolve a luminosidade natural e saudável." },
              { icon: "⚡", title: "Resultados visíveis em semanas", desc: "Eficácia clínica percebida rapidamente." },
              { icon: "🏠", title: "Aplicação simples e rápida em casa", desc: "Rotina descomplicada para o seu dia a dia." },
              { icon: "💚", title: "Seguro para todos os tipos de pele", desc: "Fórmula dermatologicamente balanceada." },
            ].map((b, i) => (
              <div key={i} className={`flex items-start gap-5 p-6 rounded-3xl bg-brand-pink/20 border border-brand-pink hover-lift reveal delay-${(i % 2) * 100}`}>
                <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-2xl flex-shrink-0">
                  {b.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">{b.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS */}
      <section className="py-20 px-4 bg-brand-pink/30">
        <div className="max-w-4xl mx-auto text-center reveal">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-16">Tratamento Luxuoso em 3 Passos</h2>
          
          <div className="flex flex-col md:flex-row gap-8 justify-center relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-brand-rose/20 -translate-y-1/2 z-0"></div>
            
            {[
              { num: "1", title: "Aplicar na área afetada", desc: "Com a pele limpa e seca, aplique uma fina camada do produto." },
              { num: "2", title: "Usar diariamente", desc: "Incorpore na sua rotina noturna para máxima absorção." },
              { num: "3", title: "Ver resultados progressivos", desc: "Acompanhe a transformação da sua pele semana a semana." },
            ].map((step, i) => (
              <div key={i} className={`flex-1 relative z-10 reveal delay-${i * 100}`}>
                <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center text-3xl font-serif font-bold text-brand-rose shadow-xl mb-6 border-4 border-brand-pink">
                  {step.num}
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PRICING SECTION */}
      <section className="py-24 px-4 bg-white" id="oferta">
        <div className="max-w-6xl mx-auto reveal">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Escolha o seu Tratamento</h2>
            <p className="text-gray-500 text-lg">Pagamento seguro somente no momento da entrega.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-end max-w-5xl mx-auto">
            {/* Card 1 */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-lg p-8 relative hover-lift reveal">
              <h3 className="text-gray-500 font-bold uppercase tracking-widest text-sm mb-4">Tratamento Básico</h3>
              <p className="text-2xl font-serif text-gray-900 mb-1">1 Unidade</p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-gray-500 font-medium">R$</span>
                <span className="text-5xl font-bold text-brand-rose">97</span>
                <span className="text-gray-500">,00</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm text-gray-700"><CheckIcon /> Frete rápido</li>
                <li className="flex items-center gap-3 text-sm text-gray-700"><CheckIcon /> Pagamento na entrega</li>
                <li className="flex items-center gap-3 text-sm text-gray-700"><CheckIcon /> Garantia de satisfação</li>
              </ul>
              
              <CTAButton href={WA_LINKS.one} className="w-full py-4 text-sm" variant="white">
                COMPRAR 1 UNIDADE
              </CTAButton>
            </div>

            {/* Card 2 - HIGHLIGHTED */}
            <div className="bg-brand-rose rounded-[2.5rem] shadow-2xl shadow-brand-rose/30 p-1 lg:scale-105 transform transition-transform relative z-10 reveal delay-100">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-gold text-white font-bold text-xs uppercase tracking-widest py-2 px-6 rounded-full shadow-lg whitespace-nowrap">
                ⭐ MAIS VENDIDO
              </div>
              
              <div className="bg-white rounded-[2.3rem] p-8 h-full">
                <h3 className="text-brand-rose font-bold uppercase tracking-widest text-sm mb-4">Tratamento Recomendado</h3>
                <p className="text-2xl font-serif text-gray-900 mb-1">2 Unidades</p>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-gray-500 font-medium">R$</span>
                  <span className="text-6xl font-bold text-brand-rose">147</span>
                  <span className="text-gray-500">,00</span>
                </div>
                
                <div className="bg-green-50 text-green-700 font-bold text-sm py-2 px-4 rounded-xl mb-6 inline-block">
                  💰 Você economiza R$ 47!
                </div>
                
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3 text-sm font-medium text-gray-800"><CheckIcon /> Frete rápido prioritário</li>
                  <li className="flex items-center gap-3 text-sm font-medium text-gray-800"><CheckIcon /> Pagamento na entrega</li>
                  <li className="flex items-center gap-3 text-sm font-medium text-gray-800"><CheckIcon /> Garantia incondicional</li>
                </ul>
                
                <CTAButton href={WA_LINKS.two} className="w-full py-5 text-sm" pulse>
                  COMPRAR KIT MAIS VENDIDO
                </CTAButton>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-lg p-8 relative hover-lift reveal delay-200">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gray-900 text-white font-bold text-xs uppercase tracking-widest py-1.5 px-4 rounded-full shadow whitespace-nowrap">
                MÁXIMA ECONOMIA
              </div>
              <h3 className="text-gray-500 font-bold uppercase tracking-widest text-sm mb-4 mt-2">Tratamento Completo</h3>
              <p className="text-2xl font-serif text-gray-900 mb-1">3 Unidades</p>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-gray-500 font-medium">R$</span>
                <span className="text-5xl font-bold text-brand-rose">197</span>
                <span className="text-gray-500">,00</span>
              </div>

              <div className="text-brand-rose font-bold text-sm mb-6">
                💰 Você economiza R$ 94!
              </div>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm text-gray-700"><CheckIcon /> Frete rápido</li>
                <li className="flex items-center gap-3 text-sm text-gray-700"><CheckIcon /> Pagamento na entrega</li>
                <li className="flex items-center gap-3 text-sm text-gray-700"><CheckIcon /> Garantia de satisfação</li>
              </ul>
              
              <CTAButton href={WA_LINKS.three} className="w-full py-4 text-sm" variant="white">
                COMPRAR COM MÁXIMA ECONOMIA
              </CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* 9. URGENCY BLOCK */}
      <section className="bg-brand-rose text-white py-12 px-4">
        <div className="max-w-3xl mx-auto text-center reveal">
          <h2 className="text-2xl md:text-3xl font-bold mb-3 flex items-center justify-center gap-3">
            <span className="text-3xl">⏳</span> Atenção: Estoque Limitado!
          </h2>
          <p className="text-brand-pink text-lg font-light">
            Apenas algumas unidades disponíveis. Promoção por tempo limitado.
          </p>
        </div>
      </section>

      {/* 10. TRUST SECTION */}
      <section className="py-20 px-4 bg-brand-beige">
        <div className="max-w-5xl mx-auto reveal">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "💳", title: "Pagamento na Entrega" },
              { icon: "🛡️", title: "Compra 100% Segura" },
              { icon: "⭐", title: "Garantia de Satisfação" },
              { icon: "✅", title: "Sem Riscos para Você" },
            ].map((t, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl shadow-sm text-center hover-lift">
                <div className="text-4xl mb-4">{t.icon}</div>
                <h3 className="font-bold text-gray-900 text-sm md:text-base leading-tight">{t.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto reveal">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Perguntas Frequentes</h2>
            <p className="text-gray-500">Tudo o que você precisa saber sobre o Amazolé</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* 12. FINAL CTA SECTION */}
      <section className="py-24 px-4 bg-gradient-to-br from-[#c0436a] to-[#8a2f4c] text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-gold opacity-10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
        
        <div className="max-w-3xl mx-auto text-center relative z-10 reveal">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
            Não deixe suas manchas definirem sua autoestima
          </h2>
          <p className="text-xl text-brand-pink mb-12 font-light">
            Aproveite essa condição especial hoje e inicie sua transformação.
          </p>
          
          <CTAButton scrollTo="oferta" variant="white" className="w-full md:w-auto text-lg py-5 px-12" pulse>
            QUERO ELIMINAR MINHAS MANCHAS AGORA
          </CTAButton>
          
          <p className="mt-6 text-sm text-brand-pink/70 flex items-center justify-center gap-2">
            <span className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
              </svg>
            </span>
            Atendimento exclusivo e humanizado
          </p>
        </div>
      </section>

      {/* 13. FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 text-center text-sm pb-32 md:pb-12 border-t-4 border-brand-rose">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-6 opacity-80">
            <img src="/product.jpg" alt="Amazolé Thumbnail" className="w-8 h-8 rounded-full object-cover grayscale" />
            <span className="text-xl font-serif font-bold text-white tracking-tight">AmazoLé</span>
          </div>
          <p className="mb-2">© {new Date().getFullYear()} AmazoLé Dermocosméticos. Todos os direitos reservados.</p>
          <p className="text-gray-500 text-xs mt-4 max-w-xl mx-auto leading-relaxed">
            Este site não é afiliado ao Facebook ou a qualquer entidade do Facebook. Depois que você sai do Facebook, a responsabilidade não é deles e sim do nosso site. Os resultados podem variar de pessoa para pessoa.
          </p>
        </div>
      </footer>

      {/* 14. STICKY MOBILE BUTTON */}
      <div className="sticky-mobile-cta">
        <a
          href={WA_LINKS.general}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => { if (typeof (window as any).fbq === "function") (window as any).fbq("track", "Lead"); }}
          className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-bold text-sm uppercase py-4 rounded-2xl shadow-lg transition-transform active:scale-95"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.031 0C5.395 0 .012 5.384.012 12.02c0 2.12.553 4.192 1.604 6.014L.015 24l6.115-1.602a11.968 11.968 0 005.901 1.562h.005c6.634 0 12.019-5.385 12.019-12.02S18.665 0 12.031 0zm0 21.944c-1.794 0-3.551-.482-5.093-1.393l-.365-.216-3.784.992.997-3.69-.237-.377a9.962 9.962 0 01-1.523-5.24C1.996 6.49 6.49 1.996 12.031 1.996c2.68 0 5.197 1.044 7.093 2.94 1.895 1.895 2.94 4.412 2.94 7.092 0 5.531-4.493 10.026-10.033 10.026v-.11zM17.53 14.47c-.302-.15-1.785-.883-2.062-.983-.278-.101-.481-.151-.683.151-.202.302-.782.983-.958 1.185-.177.202-.354.227-.656.076-1.516-.762-2.73-1.464-3.79-2.903-.273-.372.303-.346.883-1.503.076-.151.038-.277-.038-.428-.076-.151-.683-1.644-.935-2.253-.247-.59-.496-.51-.683-.52-.176-.01-.38-.01-.582-.01-.202 0-.53.076-.807.378-.277.302-1.06 1.036-1.06 2.528 0 1.493 1.085 2.935 1.236 3.136.152.202 2.138 3.264 5.176 4.545 1.873.793 2.57.854 3.424.717.97-.156 2.802-1.144 3.197-2.253.395-1.11.395-2.06.277-2.261-.118-.201-.42-.301-.722-.452z"/>
          </svg>
          Falar no WhatsApp Agora
        </a>
      </div>

      {/* 15. FLOATING WHATSAPP BUTTON (Desktop & Mobile) */}
      <a
        href={WA_LINKS.general}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => { if (typeof (window as any).fbq === "function") (window as any).fbq("track", "Lead"); }}
        className="floating-wa w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(34,197,94,0.4)] z-50 text-white hover:bg-green-600"
        aria-label="Falar no WhatsApp"
      >
        <svg className="w-9 h-9" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.031 0C5.395 0 .012 5.384.012 12.02c0 2.12.553 4.192 1.604 6.014L.015 24l6.115-1.602a11.968 11.968 0 005.901 1.562h.005c6.634 0 12.019-5.385 12.019-12.02S18.665 0 12.031 0zm0 21.944c-1.794 0-3.551-.482-5.093-1.393l-.365-.216-3.784.992.997-3.69-.237-.377a9.962 9.962 0 01-1.523-5.24C1.996 6.49 6.49 1.996 12.031 1.996c2.68 0 5.197 1.044 7.093 2.94 1.895 1.895 2.94 4.412 2.94 7.092 0 5.531-4.493 10.026-10.033 10.026v-.11zM17.53 14.47c-.302-.15-1.785-.883-2.062-.983-.278-.101-.481-.151-.683.151-.202.302-.782.983-.958 1.185-.177.202-.354.227-.656.076-1.516-.762-2.73-1.464-3.79-2.903-.273-.372.303-.346.883-1.503.076-.151.038-.277-.038-.428-.076-.151-.683-1.644-.935-2.253-.247-.59-.496-.51-.683-.52-.176-.01-.38-.01-.582-.01-.202 0-.53.076-.807.378-.277.302-1.06 1.036-1.06 2.528 0 1.493 1.085 2.935 1.236 3.136.152.202 2.138 3.264 5.176 4.545 1.873.793 2.57.854 3.424.717.97-.156 2.802-1.144 3.197-2.253.395-1.11.395-2.06.277-2.261-.118-.201-.42-.301-.722-.452z"/>
        </svg>
      </a>
    </div>
  );
}
