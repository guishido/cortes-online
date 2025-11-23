import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Play, Star, Users, Zap } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="text-2xl font-bold text-accent">Cortes Lucrativos</div>
          <nav className="hidden md:flex gap-8">
            <a href="#beneficios" className="hover:text-accent transition">
              Benefícios
            </a>
            <a href="#depoimentos" className="hover:text-accent transition">
              Depoimentos
            </a>
            <a href="#faq" className="hover:text-accent transition">
              FAQ
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 md:py-24">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent pointer-events-none" />

        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left side - Text */}
            <div className="space-y-6">
              {/* Red banner */}
              <div className="inline-block bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold">
                ⚡ Não perca tempo, comece hoje!
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Ganhe Dinheiro Criando Cortes para{" "}
                <span className="text-accent">TikTok e Shorts</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground">
                Aprenda a criar cortes virais que geram renda passiva. Minha mentoria te mostra exatamente como ganhar de R$ 2.000 a R$ 10.000 por mês editando vídeos.
              </p>

              {/* CTA Button */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg h-14 rounded-xl shadow-lg shadow-accent/50 hover:shadow-accent/70 transition-all"
                  onClick={() => window.open("https://pay.cakto.com.br/8no6fzc_661811", "_blank")}
                >
                  Quero Começar Agora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>

              {/* Urgency message */}
              <p className="text-sm text-accent font-semibold flex items-center gap-2 animate-pulse">
                <span className="inline-block w-2 h-2 bg-accent rounded-full animate-pulse" />
                ⏰ Apenas 10 vagas disponíveis esse mês
              </p>
            </div>

            {/* Right side - Video */}
            <div className="relative h-96 md:h-[500px] rounded-2xl border border-border overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/yMeF9NH63D0?si=GxgCgeRODz9RuRT_&autoplay=1&mute=1&loop=1&playlist=yMeF9NH63D0"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-16 md:py-24 bg-card/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              O que você vai aprender
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tudo que você precisa saber para começar a ganhar dinheiro com criação de cortes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: "Técnicas de Edição",
                description: "Aprenda as melhores técnicas para criar cortes que viralizam nas redes sociais"
              },
              {
                icon: Users,
                title: "Monetização",
                description: "Descubra todas as formas de ganhar dinheiro com seus cortes"
              },
              {
                icon: Star,
                title: "Estratégia de Conteúdo",
                description: "Crie uma estratégia que funciona e gera resultados consistentes"
              },
              {
                icon: CheckCircle,
                title: "Ferramentas Profissionais",
                description: "Conheça as melhores ferramentas gratuitas e pagas para edição"
              },
              {
                icon: Play,
                title: "Tendências Atuais",
                description: "Fique atualizado com as tendências mais quentes do momento"
              },
              {
                icon: Zap,
                title: "Suporte Direto",
                description: "Acesso direto para tirar dúvidas e receber feedback personalizado"
              }
            ].map((benefit, idx) => (
              <Card key={idx} className="p-6 border border-border hover:border-accent transition">
                <benefit.icon className="h-10 w-10 text-accent mb-4" />
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Resultados de Alunos
            </h2>
            <p className="text-lg text-muted-foreground">
              Veja o que meus alunos já conquistaram
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "João Silva",
                result: "R$ 1.500/mês",
                description: "Saí do zero e agora ganho um salário extra com pouco esforço."
              },
              {
                name: "Maria Santos",
                result: "R$ 2.000/mês",
                description: "Em apenas 2 meses consegui ganhar R$ 2 mil por mês criando cortes"
              },
              {
                name: "Pedro Costa",
                result: "R$ 4.000/mês",
                description: "Virou meu negócio principal. Não preciso mais trabalhar para outros"
              }
            ].map((testimonial, idx) => (
              <Card key={idx} className="p-6 border border-border">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-accent font-bold text-lg mb-2">
                  {testimonial.result}
                </p>
                <p className="text-muted-foreground mb-4">{testimonial.description}</p>
                <p className="font-semibold">{testimonial.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-card/50">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="h-145 rounded-2xl border border-border overflow-hidden">
              <img
                src="/eu.jpeg"
                alt="Guilherme Menezes"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Quem sou eu?
              </h2>

              <p className="text-lg text-muted-foreground">
                Meu nome é Guilherme Menezes, e comecei do zero criando cortes para TikTok. Em poucos meses, consegui ganhar R$ 300 reais por dia com isso.
              </p>

              <p className="text-lg text-muted-foreground">
                Desde então, venho ajudando centenas de pessoas a alcançarem a mesma liberdade financeira através da criação de conteúdo. Minha missão é democratizar o conhecimento sobre monetização de vídeos.
              </p>

              <div className="space-y-3">
                {[
                  "Mais de 15 alunos formados",
                  "Taxa de sucesso: 87% dos alunos ganham em até 50 dias"
                ].map((stat, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-lg">{stat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Perguntas Frequentes
          </h2>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: "Preciso ter experiência em edição?",
                a: "Não! A mentoria começa do zero. Você aprenderá tudo desde os conceitos básicos até técnicas avançadas."
              },
              {
                q: "Quanto tempo leva para começar a ganhar?",
                a: "Muitos alunos começam a ganhar em suas primeiras 5-6 semanas. Tudo depende do seu empenho e dedicação."
              },
              {
                q: "Qual é o investimento?",
                a: "A mentoria custa R$ 97 (pagamento único) ou 12x de R$ 11,28."
              },
              {
                q: "Há garantia de dinheiro de volta?",
                a: "Sim! Se você não ficar satisfeito nos primeiros 7 dias, devolvemos 100% do seu dinheiro, sem perguntas."
              }
            ].map((faq, idx) => (
              <Card key={idx} className="p-6 border border-border">
                <h3 className="font-bold text-lg mb-2">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Investimento na Sua Liberdade Financeira
            </h2>
            <p className="text-lg text-muted-foreground">
              Escolha a forma que funciona melhor para você
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="p-8 border-2 border-accent relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-bold">
                MAIS POPULAR
              </div>

              <div className="text-center">
                <p className="text-muted-foreground mb-2">Mentoria Completa</p>
                <div className="text-5xl font-bold mb-2">
                  R$ 97
                  <span className="text-lg text-muted-foreground font-normal">/unico</span>
                </div>
                <p className="text-muted-foreground mb-6">ou 12x de R$ 11,28</p>

                <Button
                  size="lg"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg h-12 rounded-lg shadow-lg shadow-accent/50 mb-6"
                  onClick={() => window.open("https://pay.cakto.com.br/8no6fzc_661811", "_blank")}
                >
                  Garantir Minha Vaga Agora
                </Button>

                <div className="space-y-3 text-left">
                  {[
                    "Suporte direto por 45 dias",
                    "Comunidade exclusiva de alunos",
                    "Garantia de 7 dias ou seu dinheiro de volta"
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/50 border-t border-border py-8">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground">
              © 2025 Monetize seu Tempo. Todos os direitos reservados.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-muted-foreground hover:text-accent transition">
                Política de Privacidade
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition">
                Termos de Serviço
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
