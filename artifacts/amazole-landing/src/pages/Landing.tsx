import { useState } from "react";

const WA_BASE = "https://w.app/p5b20h";

function waLink(msg: string) {
  return `${WA_BASE}?text=${encodeURIComponent(msg)}`;
}

const WA_LINKS = {
  one: waLink("Olá, quero comprar 1 unidade do Amazolé"),
  two: waLink("Olá, quero comprar o kit com 2 unidades do Amazolé (mais vendido)"),
  three: waLink("Olá, quero comprar o kit com 3 unidades do Amazolé (máxima economia)"),
  general: waLink("Olá, quero eliminar minhas manchas com o Amazolé"),
};

const testimonials = [
  {
    name: "Mariana S.",
    city: "São Paulo, SP",
    text: "Minha pele mudou completamente em 2 semanas! As manchas da axila sumiram e me sinto muito mais confiante.",
    stars: 5,
  },
  {
    name: "Fernanda C.",
    city: "Rio de Janeiro, RJ",
    text: "Usei por 15 dias e já vi resultados incríveis! As marcas de acne clarearam bastante. Recomendo demais!",
    stars: 5,
  },
  {
    name: "Juliana M.",
    city: "Belo Horizonte, MG",
    text: "Tentei vários produtos para melasma e nada funcionava. O Amazolé foi o único que realmente clareou minha pele!",
    stars: 5,
  },
  {
    name: "Ana Paula R.",
    city: "Curitiba, PR",
    text: "Produto incrível! Comprei 2 unidades e já pedi mais. A entrega foi rápida e o pagamento só na entrega me deu muita segurança.",
    stars: 5,
  },
  {
    name: "Camila T.",
    city: "Fortaleza, CE",
    text: "Em menos de 1 mês meu tom de pele ficou muito mais uniforme. Produto maravilhoso, super recomendo!",
    stars: 5,
  },
];

const faqs = [
  {
    q: "Funciona para melasma?",
    a: "Sim! O Amazolé foi desenvolvido especialmente para tratar melasma, manchas escuras, marcas de acne e desuniformidade do tom de pele. Sua fórmula avançada age diretamente na melanina para clarear as manchas com segurança.",
  },
  {
    q: "Em quanto tempo vejo resultados?",
    a: "A maioria dos clientes começa a ver resultados visíveis em 2 a 4 semanas de uso contínuo. Para manchas mais intensas, o tratamento completo pode levar de 4 a 8 semanas.",
  },
  {
    q: "Como funciona o pagamento?",
    a: "Você só paga quando receber o produto na sua casa! Trabalhamos com pagamento na entrega (dinheiro ou maquininha), então não há nenhum risco para você. Compre com total tranquilidade.",
  },
  {
    q: "Posso usar em qualquer região do corpo?",
    a: "Sim! O Amazolé pode ser usado em manchas na face, axila, virilha, joelhos, cotovelos e qualquer outra região com manchas ou tom de pele desigual.",
  },
  {
    q: "Tem garantia?",
    a: "Absolutamente! Se você não ficar satisfeita com os resultados, devolvemos o seu dinheiro. Sua satisfação é nossa prioridade e não abrimos mão disso.",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function CTAButton({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "green";
  className?: string;
}) {
  const base =
    "block text-center font-bold text-white rounded-2xl px-6 py-4 text-base uppercase tracking-wide transition-transform active:scale-95 cursor-pointer";
  const colors =
    variant === "green"
      ? "bg-green-500 hover:bg-green-600 shadow-lg"
      : "bg-gradient-to-r from-pink-500 to-pink-700 shadow-lg cta-pulse";

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${colors} ${className}`}>
      {children}
    </a>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-pink-100 rounded-2xl overflow-hidden">
      <button
        className="w-full text-left px-5 py-4 flex items-center justify-between gap-3 font-semibold text-gray-800 bg-white hover:bg-pink-50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span>{q}</span>
        <span className="text-pink-500 text-xl flex-shrink-0">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div className="px-5 pb-4 text-gray-600 leading-relaxed bg-pink-50 text-sm">
          {a}
        </div>
      )}
    </div>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-white font-sans">

      {/* TOP BANNER */}
      <div className="bg-pink-600 text-white text-center py-2 px-4 text-sm font-medium">
        🔥 OFERTA ESPECIAL — Pague somente na entrega! Últimas unidades disponíveis!
      </div>

      {/* HEADER */}
      <header className="bg-white shadow-sm py-3 px-4 flex items-center justify-center">
        <div className="flex items-center gap-2">
          <img src="/product.jpg" alt="Amazolé" className="w-10 h-10 rounded-full object-cover" />
          <span className="text-xl font-bold text-pink-700">AmazoLé</span>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-gradient-to-b from-pink-50 to-white px-4 pt-8 pb-10 text-center">
        <div className="max-w-lg mx-auto">
          <div className="inline-block bg-pink-100 text-pink-700 text-xs font-bold uppercase tracking-widest rounded-full px-4 py-1.5 mb-4">
            ✨ Clareador Natural Avançado
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
            Elimine Manchas da Pele em Poucas Semanas{" "}
            <span className="text-pink-600">Sem Gastar com Tratamentos Caros</span>
          </h1>

          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            Clareador Amazolé com fórmula avançada para manchas, melasma e marcas de acne
          </p>

          <img
            src="/product.jpg"
            alt="Amazolé Esfoliante Clareador"
            className="w-64 md:w-80 mx-auto rounded-3xl shadow-xl mb-6 object-cover"
          />

          <div className="bg-white border border-green-200 rounded-2xl p-4 mb-6 shadow-sm">
            <p className="text-green-700 font-bold text-base flex items-center justify-center gap-2">
              🛡️ Pagamento somente na entrega (100% seguro)
            </p>
            <p className="text-green-600 text-sm mt-1">
              Você só paga quando receber — sem risco nenhum!
            </p>
          </div>

          <CTAButton href={WA_LINKS.general} className="text-lg py-5 bounce-slow">
            🌿 QUERO ELIMINAR MINHAS MANCHAS AGORA
          </CTAButton>

          <p className="text-xs text-gray-400 mt-3">
            Clique acima e fale diretamente conosco pelo WhatsApp
          </p>
        </div>
      </section>

      {/* BEFORE/AFTER */}
      <section className="px-4 py-10 bg-white">
        <div className="max-w-lg mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Resultados Reais em 15 dias</h2>
          <p className="text-gray-500 mb-6 text-sm">Veja a transformação de clientes reais usando o Amazolé</p>
          <img
            src="/before-after.jpg"
            alt="Antes e depois do uso do Amazolé"
            className="w-full max-w-sm mx-auto rounded-3xl shadow-xl"
          />
          <p className="text-pink-600 font-semibold mt-4 text-sm">
            ✅ Resultados visíveis em apenas 15 dias de uso!
          </p>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="px-4 py-10 bg-pink-50">
        <div className="max-w-lg mx-auto text-center">
          <div className="inline-block bg-pink-600 text-white text-sm font-bold rounded-full px-5 py-2 mb-4">
            ⭐ +1.000 clientes satisfeitos
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">O que nossas clientes dizem</h2>
          <div className="space-y-4">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 shadow-sm text-left">
                <Stars count={t.stars} />
                <p className="text-gray-700 mt-2 text-sm leading-relaxed italic">"{t.text}"</p>
                <p className="text-gray-500 text-xs mt-3 font-medium">
                  {t.name} — {t.city}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="px-4 py-10 bg-white">
        <div className="max-w-lg mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
            Por que escolher o Amazolé?
          </h2>
          <p className="text-gray-500 text-center mb-7 text-sm">
            Fórmula exclusiva desenvolvida para resultados reais
          </p>
          <div className="space-y-3">
            {[
              { icon: "✨", text: "Clareia manchas escuras com eficácia comprovada" },
              { icon: "🌿", text: "Reduz marcas de acne e cicatrizes" },
              { icon: "🎯", text: "Uniformiza o tom da pele de forma natural" },
              { icon: "⚡", text: "Resultados visíveis em poucas semanas de uso" },
              { icon: "🏠", text: "Fácil de usar em casa, sem precisar de clínica" },
              { icon: "💚", text: "Funciona para melasma, manchas e descoloração" },
            ].map((b, i) => (
              <div key={i} className="flex items-center gap-4 bg-pink-50 rounded-2xl px-5 py-4">
                <span className="text-2xl flex-shrink-0">{b.icon}</span>
                <p className="text-gray-800 font-medium text-sm">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="px-4 py-10 bg-gradient-to-b from-pink-50 to-pink-100" id="comprar">
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-2">
            <span className="inline-block bg-red-500 text-white text-xs font-bold uppercase tracking-widest rounded-full px-4 py-1.5">
              🔥 OFERTA ESPECIAL — Tempo Limitado
            </span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-2 mt-3">
            Escolha seu kit Amazolé
          </h2>
          <p className="text-gray-500 text-center mb-7 text-sm">
            Quanto mais você pede, mais economiza!
          </p>

          <div className="space-y-4">
            {/* 1 unit */}
            <div className="bg-white rounded-3xl shadow-md p-6 border border-gray-100">
              <div className="text-center">
                <p className="text-gray-500 text-sm font-medium mb-1">1 Unidade</p>
                <p className="text-4xl font-extrabold text-gray-900">
                  R$ <span className="text-pink-600">97</span>
                </p>
                <p className="text-green-600 text-xs font-medium mt-1">✅ Pagamento na entrega</p>
              </div>
              <CTAButton href={WA_LINKS.one} variant="primary" className="mt-5 text-sm">
                📦 QUERO MEU AMAZOLÉ COM DESCONTO
              </CTAButton>
            </div>

            {/* 2 units — BEST SELLER */}
            <div className="bg-white rounded-3xl shadow-xl p-6 border-2 border-pink-500 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-pink-600 text-white text-xs font-bold uppercase rounded-full px-5 py-2 shadow-lg whitespace-nowrap">
                  ⭐ MAIS VENDIDO
                </span>
              </div>
              <div className="text-center mt-2">
                <p className="text-gray-500 text-sm font-medium mb-1">Kit 2 Unidades</p>
                <p className="text-4xl font-extrabold text-gray-900">
                  R$ <span className="text-pink-600">147</span>
                </p>
                <p className="text-gray-400 text-xs line-through mt-0.5">De R$ 194</p>
                <p className="text-green-600 text-xs font-bold mt-1">💰 Você economiza R$ 47!</p>
                <p className="text-green-600 text-xs font-medium mt-0.5">✅ Pagamento na entrega</p>
              </div>
              <CTAButton href={WA_LINKS.two} variant="primary" className="mt-5 text-sm cta-pulse">
                🌟 QUERO MEU KIT DE 2 COM DESCONTO
              </CTAButton>
            </div>

            {/* 3 units */}
            <div className="bg-white rounded-3xl shadow-md p-6 border border-gray-100 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-green-600 text-white text-xs font-bold uppercase rounded-full px-5 py-2 shadow whitespace-nowrap">
                  💚 MÁXIMA ECONOMIA
                </span>
              </div>
              <div className="text-center mt-2">
                <p className="text-gray-500 text-sm font-medium mb-1">Kit 3 Unidades</p>
                <p className="text-4xl font-extrabold text-gray-900">
                  R$ <span className="text-pink-600">197</span>
                </p>
                <p className="text-gray-400 text-xs line-through mt-0.5">De R$ 291</p>
                <p className="text-green-600 text-xs font-bold mt-1">💰 Você economiza R$ 94!</p>
                <p className="text-green-600 text-xs font-medium mt-0.5">✅ Pagamento na entrega</p>
              </div>
              <CTAButton href={WA_LINKS.three} variant="green" className="mt-5 text-sm">
                💚 QUERO MEU KIT DE 3 COM DESCONTO
              </CTAButton>
            </div>
          </div>

          <p className="text-center text-xs text-gray-500 mt-5">
            🔒 Compra 100% segura — Você só paga quando receber em casa
          </p>
        </div>
      </section>

      {/* TRUST */}
      <section className="px-4 py-10 bg-white">
        <div className="max-w-lg mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-7">
            Compre com Total Segurança
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "💳", title: "Pagamento na Entrega", desc: "Pague só quando receber" },
              { icon: "🛡️", title: "Sem Risco", desc: "Zero risco para você" },
              { icon: "⭐", title: "Satisfação Garantida", desc: "Ou seu dinheiro de volta" },
              { icon: "✅", title: "Resultados Visíveis", desc: "Comprovado por +1.000 clientes" },
            ].map((t, i) => (
              <div key={i} className="bg-pink-50 rounded-2xl p-4 text-center">
                <div className="text-3xl mb-2">{t.icon}</div>
                <p className="font-bold text-gray-800 text-sm">{t.title}</p>
                <p className="text-gray-500 text-xs mt-1">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-10 bg-pink-50">
        <div className="max-w-lg mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-7">
            Perguntas Frequentes
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-4 py-12 bg-gradient-to-br from-pink-600 to-pink-800 text-white text-center">
        <div className="max-w-lg mx-auto">
          <div className="inline-block bg-white/20 rounded-full px-4 py-1.5 text-sm font-bold mb-4">
            ⏳ Últimas unidades disponíveis
          </div>
          <h2 className="text-3xl font-extrabold mb-3 leading-tight">
            Não perca essa oferta exclusiva!
          </h2>
          <p className="text-pink-100 text-base mb-2">
            Promoção por tempo limitado
          </p>
          <p className="text-pink-100 text-sm mb-8">
            Pague somente quando receber em casa — sem risco nenhum!
          </p>

          <a
            href={WA_LINKS.general}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-white text-pink-700 font-extrabold text-lg uppercase py-5 px-8 rounded-2xl shadow-2xl hover:bg-pink-50 transition-colors active:scale-95 mb-4"
          >
            🌿 QUERO ELIMINAR MINHAS MANCHAS AGORA
          </a>

          <p className="text-pink-200 text-xs">
            Clique acima e fale diretamente conosco no WhatsApp
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 px-4 text-xs pb-24 md:pb-6">
        <p className="font-medium text-gray-300 mb-1">AmazoLé — Clareador Natural</p>
        <p>© 2025 AmazoLé. Todos os direitos reservados.</p>
        <p className="mt-2 text-gray-500">
          Os resultados podem variar de pessoa para pessoa.
        </p>
      </footer>

      {/* STICKY MOBILE CTA */}
      <div className="sticky-cta md:hidden">
        <a
          href={WA_LINKS.general}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center font-extrabold text-white text-base uppercase tracking-wide py-3"
        >
          💬 FALAR NO WHATSAPP AGORA
        </a>
      </div>
    </div>
  );
}
