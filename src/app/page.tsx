"use client";

import { useState, useEffect } from "react";
import { Heart, Clock, CheckCircle2, XCircle, Gift, Shield, Star, Users, TrendingUp, Sparkles, ArrowRight, Download } from "lucide-react";

export default function SalesPage() {
  const [timeLeft, setTimeLeft] = useState({ minutes: 15, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        } else {
          return { minutes: 15, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const scrollToCTA = () => {
    document.getElementById("cta-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Urgency Timer */}
      <div className="bg-gradient-to-r from-red-500 to-red-600 text-white py-4 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-center">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 animate-pulse" />
            <span className="font-bold text-sm sm:text-base">⚠️ Oferta Exclusiva Disponível Apenas por Tempo Limitado</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm">
            <span className="text-2xl font-bold tabular-nums">
              {String(timeLeft.minutes).padStart(2, "0")}:{String(timeLeft.seconds).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 sm:py-20">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Você Não Merece Viver <span className="text-red-600">Preso ao Cigarro</span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-700 mb-8 leading-relaxed">
            A vida está passando… e você pode recuperá-la. <br className="hidden sm:block" />
            <span className="font-semibold text-green-600">Sua família quer você presente — de verdade.</span>
          </p>
          
          <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-12 mb-8">
            <img 
              src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=800&h=400&fit=crop" 
              alt="Família feliz abraçando" 
              className="w-full h-64 sm:h-80 object-cover rounded-xl mb-6 shadow-lg"
            />
            <p className="text-lg sm:text-xl text-gray-600 mb-8 italic">
              "Imagine acordar sem tosse, respirar fundo sem dor, e estar presente nos momentos que realmente importam..."
            </p>
            <button 
              onClick={scrollToCTA}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-5 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-105 flex items-center gap-3 mx-auto"
            >
              <Download className="w-6 h-6" />
              Baixar Agora — Comece Seu Novo Capítulo
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Emotional Story Section */}
      <section className="bg-gradient-to-r from-blue-50 to-cyan-50 py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
              Quantos Momentos Você Já Perdeu?
            </h2>
            
            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1628191010210-a59de3e072f6?w=400&h=300&fit=crop" 
                  alt="Mão segurando cigarro" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <p className="text-gray-700 leading-relaxed">
                  Aquele aniversário que você saiu no meio para fumar. A festa da escola do seu filho onde você ficou do lado de fora. 
                  Os abraços que seus netos evitam por causa do cheiro...
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=300&fit=crop" 
                  alt="Pessoa respirando ar puro" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <p className="text-gray-700 leading-relaxed">
                  Mas imagine: acordar sem tosse, brincar com seus filhos sem perder o fôlego, estar presente de verdade. 
                  Não é tarde demais. Você merece essa liberdade.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
              <Heart className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <p className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4">
                Parar de fumar não é sobre força de vontade.
              </p>
              <p className="text-lg text-gray-600">
                É sobre ter o método certo, no momento certo, com o apoio certo. E esse momento é agora.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
            Sua Vida Antes e Depois
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            A transformação que vai mudar tudo
          </p>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
            {/* ANTES */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-8 shadow-xl border-4 border-gray-300">
              <div className="flex items-center gap-3 mb-6">
                <XCircle className="w-10 h-10 text-red-600" />
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800">ANTES</h3>
              </div>
              
              <img 
                src="https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?w=500&h=300&fit=crop" 
                alt="Cigarro e cinzeiro" 
                className="w-full h-48 object-cover rounded-lg mb-6 opacity-80"
              />

              <ul className="space-y-4">
                {[
                  "Dependência constante e ansiedade",
                  "Cheiro forte em roupas e cabelo",
                  "Tosse persistente todas as manhãs",
                  "Falta de ar ao subir escadas",
                  "Medo constante pela sua saúde",
                  "Culpa ao olhar para sua família",
                  "Gastos mensais que nunca param"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* DEPOIS */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-8 shadow-2xl border-4 border-green-400">
              <div className="flex items-center gap-3 mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800">DEPOIS</h3>
              </div>
              
              <img 
                src="https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=500&h=300&fit=crop" 
                alt="Pessoa feliz respirando ar puro" 
                className="w-full h-48 object-cover rounded-lg mb-6"
              />

              <ul className="space-y-4">
                {[
                  "Respiração leve e profunda",
                  "Liberdade total e paz interior",
                  "Autoestima renovada e orgulho",
                  "Economia de milhares por ano",
                  "Energia para viver plenamente",
                  "Presença real com quem você ama",
                  "Futuro saudável garantido"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Health Impact Section */}
      <section className="bg-gradient-to-r from-red-50 to-orange-50 py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
              O Que Está Realmente em Jogo
            </h2>

            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=400&fit=crop" 
                alt="Comparação pulmão saudável vs fumante" 
                className="w-full h-64 sm:h-80 object-cover"
              />
              
              <div className="p-8 sm:p-12">
                <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-6">
                  Cada cigarro rouba <span className="font-bold text-red-600">11 minutos</span> da sua vida. 
                  Não são apenas números — são momentos com seus filhos, netos, cônjuge. 
                  São risadas, abraços, memórias que você nunca vai criar.
                </p>
                
                <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg mb-6">
                  <p className="text-gray-800 font-semibold mb-2">
                    Mas aqui está a boa notícia:
                  </p>
                  <p className="text-gray-700">
                    Seu corpo começa a se recuperar <span className="font-bold">20 minutos</span> após o último cigarro. 
                    Em 1 ano, seu risco de doença cardíaca cai pela metade. Em 10 anos, você praticamente eliminou o risco de câncer de pulmão.
                  </p>
                </div>

                <p className="text-xl font-bold text-green-600 text-center">
                  Não é tarde demais. Nunca é tarde demais.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the eBook */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <Sparkles className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Apresentando: Liberdade Sem Fumaça
              </h2>
              <p className="text-xl text-gray-600">
                O método simples, direto e poderoso que já ajudou centenas de pessoas a se libertarem
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-2xl p-8 sm:p-12 mb-8">
              <div className="grid sm:grid-cols-2 gap-8 mb-8">
                <div>
                  <img 
                    src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=500&fit=crop" 
                    alt="eBook Liberdade Sem Fumaça" 
                    className="w-full rounded-xl shadow-2xl"
                  />
                </div>
                
                <div className="flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    O que você vai descobrir:
                  </h3>
                  
                  <ul className="space-y-4">
                    {[
                      { icon: CheckCircle2, text: "Plano de 21 Dias passo a passo" },
                      { icon: Clock, text: "Protocolo de 90 Segundos anti-fissura" },
                      { icon: Heart, text: "Técnicas mentais comprovadas" },
                      { icon: Shield, text: "Plano anti-recaída definitivo" },
                      { icon: Users, text: "Estratégias para lidar com gatilhos sociais" },
                      { icon: TrendingUp, text: "Como recuperar sua saúde rapidamente" }
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="bg-green-500 p-2 rounded-full">
                          <item.icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-gray-700 font-medium">{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg">
                <p className="text-center text-gray-700 text-lg leading-relaxed">
                  <span className="font-bold text-blue-600">Acessível para qualquer idade.</span> Ideal para quem já tentou de tudo e não conseguiu. 
                  Linguagem simples, sem jargões médicos, focado em resultados reais.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bonuses Section */}
      <section className="bg-gradient-to-r from-purple-50 to-pink-50 py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <Gift className="w-16 h-16 text-purple-600 mx-auto mb-4" />
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Bônus Exclusivos (Valor: R$ 297)
              </h2>
              <p className="text-xl text-gray-600">
                Ferramentas extras para garantir seu sucesso
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              {[
                {
                  title: "Bônus #1",
                  subtitle: "Planilha de Economia Anual",
                  description: "Veja quanto dinheiro você está economizando a cada dia, semana e mês. Motivação visual poderosa!",
                  icon: TrendingUp,
                  color: "from-green-500 to-emerald-600"
                },
                {
                  title: "Bônus #2",
                  subtitle: "Checklist Anti-Fissura",
                  description: "10 ações imediatas para vencer qualquer vontade de fumar em menos de 3 minutos.",
                  icon: CheckCircle2,
                  color: "from-blue-500 to-cyan-600"
                },
                {
                  title: "Bônus #3",
                  subtitle: "Carta Motivacional Personalizada",
                  description: "Um guia para você escrever sua própria carta do futuro — leia nos momentos difíceis.",
                  icon: Heart,
                  color: "from-red-500 to-pink-600"
                }
              ].map((bonus, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <div className={`bg-gradient-to-r ${bonus.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <bonus.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">{bonus.title}</h3>
                  <p className="text-lg font-semibold text-gray-700 mb-3 text-center">{bonus.subtitle}</p>
                  <p className="text-gray-600 text-center">{bonus.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Author Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
              Quem Criou Este Método?
            </h2>

            <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl shadow-2xl p-8 sm:p-12">
              <div className="flex flex-col sm:flex-row gap-8 items-center mb-8">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" 
                  alt="Autor do eBook" 
                  className="w-48 h-48 rounded-full object-cover shadow-xl border-4 border-white"
                />
                
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Dr. Ricardo Almeida</h3>
                  <p className="text-lg text-gray-600 mb-4">Ex-fumante de 18 anos | Especialista em Dependência Química</p>
                  <div className="flex gap-2 flex-wrap">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">15 anos de experiência</span>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">+2.000 pessoas ajudadas</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p className="text-lg">
                  <span className="font-bold text-gray-900">"Eu fumei por 18 anos."</span> Comecei aos 16, achando que era só uma fase. 
                  Aos 34, eu estava fumando 2 maços por dia, com tosse crônica e medo constante de deixar meus filhos sem pai.
                </p>
                
                <p className="text-lg">
                  Tentei de tudo: adesivos, chicletes, hipnose, força de vontade. Nada funcionava por mais de algumas semanas. 
                  Até que descobri que o problema não era a nicotina — era a forma como eu estava tentando parar.
                </p>
                
                <p className="text-lg">
                  Depois de estudar neurociência, psicologia comportamental e testar em mim mesmo, criei um método que funcionou. 
                  Parei há 12 anos e nunca mais voltei. Desde então, dedico minha vida a ajudar pessoas como você a conquistarem essa liberdade.
                </p>

                <div className="bg-blue-100 border-l-4 border-blue-500 p-6 rounded-lg mt-6">
                  <p className="text-gray-800 font-semibold italic">
                    "Se eu consegui depois de 18 anos fumando 2 maços por dia, você também consegue. 
                    E eu vou te mostrar exatamente como."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gradient-to-r from-green-50 to-emerald-50 py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <Star className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Histórias Reais de Transformação
              </h2>
              <p className="text-xl text-gray-600">
                Pessoas comuns que conquistaram a liberdade
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                {
                  name: "Maria Helena, 52 anos",
                  years: "Fumou por 28 anos",
                  text: "Fumei desde os 24 anos. Já tinha desistido de parar. Mas quando meu neto nasceu, eu sabia que precisava mudar. O método do Dr. Ricardo foi diferente de tudo que tentei. Hoje, 8 meses sem fumar, eu brinco com meu neto sem perder o fôlego. Minha filha me abraça sem reclamar do cheiro. Valeu cada segundo.",
                  image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"
                },
                {
                  name: "Carlos Eduardo, 45 anos",
                  years: "Fumou por 22 anos",
                  text: "2 maços por dia durante 22 anos. Minha esposa implorava para eu parar. Eu tentava e falhava. Com esse eBook, entendi que eu estava fazendo tudo errado. O protocolo de 90 segundos salvou minha vida. Hoje, 1 ano livre, economizei mais de R$ 8.000 e minha saúde voltou. Meus filhos têm o pai que merecem.",
                  image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop"
                },
                {
                  name: "Ana Paula, 38 anos",
                  years: "Fumou por 15 anos",
                  text: "Comecei na faculdade e nunca consegui parar. Tinha vergonha de fumar perto dos meus filhos. O plano de 21 dias foi perfeito para mim — simples e direto. Hoje, 6 meses depois, minha autoestima está lá em cima. Corro com meus filhos, subo escadas sem cansar. Me sinto viva de novo.",
                  image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop"
                },
                {
                  name: "José Roberto, 61 anos",
                  years: "Fumou por 35 anos",
                  text: "35 anos fumando. Achei que era tarde demais. Mas meu médico me alertou: ou você para, ou as consequências vão ser graves. Esse método me deu esperança. Segui cada passo. Hoje, 10 meses livre, minha pressão normalizou, não tenho mais tosse. Vou conhecer meus netos crescerem. Gratidão eterna.",
                  image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"
                }
              ].map((testimonial, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="w-16 h-16 rounded-full object-cover border-4 border-green-200"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-red-600 font-medium">{testimonial.years}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed italic">"{testimonial.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl shadow-2xl p-8 sm:p-12 border-4 border-green-400">
              <div className="text-center">
                <Shield className="w-20 h-20 text-green-600 mx-auto mb-6" />
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                  Garantia Incondicional de 7 Dias
                </h2>
                <p className="text-xl text-gray-700 leading-relaxed mb-6">
                  Você não corre <span className="font-bold text-green-600">nenhum risco</span>. 
                  Baixe o eBook, aplique o método por 7 dias. Se você não sentir que está no caminho certo, 
                  basta enviar um email e devolvemos 100% do seu investimento.
                </p>
                <p className="text-lg text-gray-600 mb-8">
                  Sem perguntas. Sem burocracia. Sem complicação.
                </p>
                <div className="bg-white rounded-xl p-6 shadow-lg inline-block">
                  <p className="text-2xl font-bold text-green-600">
                    Risco Zero. Resultado Garantido.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta-section" className="bg-gradient-to-r from-green-600 to-emerald-700 py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Sua Nova Vida Começa Agora
            </h2>
            <p className="text-xl sm:text-2xl mb-8 leading-relaxed">
              Não espere mais um dia. Não perca mais um momento. <br className="hidden sm:block" />
              Sua família está esperando por você.
            </p>

            <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-12 mb-8">
              <div className="mb-8">
                <p className="text-gray-500 text-lg line-through mb-2">De R$ 197,00</p>
                <p className="text-5xl sm:text-6xl font-bold text-green-600 mb-2">R$ 47,00</p>
                <p className="text-gray-600 text-lg">Oferta por tempo limitado</p>
              </div>

              <div className="space-y-4 mb-8 text-left">
                {[
                  "✅ eBook Completo: Liberdade Sem Fumaça",
                  "✅ Plano de 21 Dias Passo a Passo",
                  "✅ Protocolo de 90 Segundos Anti-Fissura",
                  "✅ Bônus #1: Planilha de Economia (R$ 97)",
                  "✅ Bônus #2: Checklist Anti-Fissura (R$ 97)",
                  "✅ Bônus #3: Carta Motivacional (R$ 97)",
                  "✅ Garantia de 7 Dias - Risco Zero",
                  "✅ Acesso Imediato e Vitalício"
                ].map((item, i) => (
                  <p key={i} className="text-gray-700 text-lg font-medium flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                    {item}
                  </p>
                ))}
              </div>

              <button 
                onClick={() => window.open('https://pay.hotmart.com/seu-link-aqui', '_blank')}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold text-xl sm:text-2xl px-8 py-6 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3"
              >
                <Download className="w-8 h-8" />
                Quero Meu eBook Agora
                <ArrowRight className="w-8 h-8" />
              </button>

              <p className="text-gray-500 text-sm mt-4">
                🔒 Pagamento 100% seguro | Acesso imediato após confirmação
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <Users className="w-8 h-8 mx-auto mb-2" />
                <p className="font-bold text-lg">+2.000</p>
                <p className="text-sm">Pessoas Ajudadas</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <Star className="w-8 h-8 mx-auto mb-2" />
                <p className="font-bold text-lg">4.9/5.0</p>
                <p className="text-sm">Avaliação Média</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <Shield className="w-8 h-8 mx-auto mb-2" />
                <p className="font-bold text-lg">7 Dias</p>
                <p className="text-sm">Garantia Total</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Emotional Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <img 
              src="https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&h=400&fit=crop" 
              alt="Família feliz reunida" 
              className="w-full h-64 sm:h-96 object-cover rounded-2xl shadow-2xl mb-12"
            />

            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-8 leading-tight">
              Imagine Esse Momento...
            </h2>

            <div className="space-y-6 text-lg sm:text-xl text-gray-700 leading-relaxed mb-12">
              <p>
                Você acorda sem tosse. Respira fundo, e o ar entra limpo, sem dor. 
                Você desce as escadas sem perder o fôlego.
              </p>
              
              <p>
                Seu filho te abraça forte e não se afasta. Sua esposa sorri, orgulhosa. 
                Seus netos correm até você, e você corre com eles — de verdade.
              </p>
              
              <p className="font-semibold text-green-600 text-2xl">
                Você está livre. Você está presente. Você está vivo.
              </p>

              <p>
                Esse momento pode ser seu. Não amanhã. Não na próxima segunda-feira. <br />
                <span className="font-bold text-gray-900">Agora.</span>
              </p>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl shadow-xl p-8 sm:p-12 mb-12">
              <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                A vida está passando.
              </p>
              <p className="text-xl text-gray-700 mb-6">
                Cada dia que você adia é um dia a menos com quem você ama. 
                Um dia a menos de saúde. Um dia a menos de liberdade.
              </p>
              <p className="text-2xl font-bold text-green-600">
                Mas hoje, você pode escolher diferente.
              </p>
            </div>

            <button 
              onClick={() => window.open('https://pay.hotmart.com/seu-link-aqui', '_blank')}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold text-xl sm:text-2xl px-12 py-6 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-105 flex items-center gap-3 mx-auto mb-8"
            >
              <Heart className="w-8 h-8" />
              Liberte-se do Cigarro — Faça o Download
              <ArrowRight className="w-8 h-8" />
            </button>

            <p className="text-gray-600 text-lg italic">
              "O melhor momento para parar de fumar foi quando você começou. <br />
              O segundo melhor momento é agora."
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 mb-4">
            © 2024 Liberdade Sem Fumaça. Todos os direitos reservados.
          </p>
          <p className="text-gray-500 text-sm">
            Este produto não substitui orientação médica profissional. Consulte seu médico.
          </p>
        </div>
      </footer>
    </div>
  );
}
