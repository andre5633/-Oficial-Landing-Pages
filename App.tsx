import React, { useEffect, useState } from 'react';
import { 
  BarChart3, 
  Brain, 
  CheckCircle2, 
  Database, 
  Lock, 
  MessageSquare, 
  ShieldCheck, 
  TrendingUp, 
  Zap,
  XCircle,
  Award,
  Quote
} from 'lucide-react';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { Section } from './components/Section';
import { AccordionItem } from './components/Accordion';

const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(900); // 15 minutos em segundos

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const formatNumber = (num: number) => String(num).padStart(2, '0');

  return (
    <div className="bg-[#9B111E] py-4 md:py-6 border-b border-black/10">
      <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12">
        <h2 className="text-white font-black text-xl md:text-2xl tracking-tighter text-center md:text-left">
          OFERTA POR TEMPO LIMITADO
        </h2>
        
        <div className="flex items-center gap-3">
          {/* Minutos */}
          <div className="flex flex-col items-center">
            <div className="bg-black text-white text-2xl md:text-4xl font-bold w-14 h-14 md:w-20 md:h-20 flex items-center justify-center rounded-lg shadow-lg">
              {formatNumber(minutes)}
            </div>
            <span className="text-white text-[10px] md:text-xs font-bold mt-2 tracking-widest uppercase">Minutos</span>
          </div>

          <div className="text-white text-2xl md:text-4xl font-bold mb-6 md:mb-8">:</div>

          {/* Segundos */}
          <div className="flex flex-col items-center">
            <div className="bg-black text-white text-2xl md:text-4xl font-bold w-14 h-14 md:w-20 md:h-20 flex items-center justify-center rounded-lg shadow-lg">
              {formatNumber(seconds)}
            </div>
            <span className="text-white text-[10px] md:text-xs font-bold mt-2 tracking-widest uppercase">Segundos</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  // Teste de implementação do Google Analytics
  useEffect(() => {
    if (typeof (window as any).gtag === 'function') {
      console.log('✅ Google Analytics (gtag.js) detectado com sucesso!');
      (window as any).gtag('event', 'app_loaded', {
        'event_category': 'Engagement',
        'event_label': 'Landing Page Loaded'
      });
    } else {
      console.warn('⚠️ Google Analytics (gtag.js) não foi encontrado ou ainda não carregou.');
    }
  }, []);

  const handleScrollToCheckout = () => {
    const element = document.getElementById('pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Dispara evento de analytics
    if (typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', 'click_cta', {
        'event_category': 'Conversion',
        'event_label': 'CTA Button Clicked'
      });
    }
  };

  return (
    <div className="bg-black text-white selection:bg-brand-green selection:text-black font-sans">
      
      {/* SEÇÃO DO TIMER */}
      <CountdownSection />

      {/* Background Glow Effects */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-brand-green/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-blue-600/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[30vw] h-[30vw] bg-purple-600/10 rounded-full blur-[100px] mix-blend-screen" />
      </div>

      {/* SEÇÃO 1: HERO / DOBRA 1 */}
      <Section className="pt-10 pb-10 md:pt-14 md:pb-14 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
          <span className="text-xs md:text-sm font-semibold tracking-widest text-zinc-300 uppercase">
            Para Profissionais que estão cansados de perder HORAS em planilhas
          </span>
        </div>
        
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-black mb-6 leading-tight tracking-tight">
        Pare de perde tempo: Deixe a IA fazer o trabalho pesado das planilhas enquanto você <span className="text-gradient-green">foca no que realmente importa.</span>
        </h1>
        
        <p className="text-1xl md:text-2xl text-zinc-400 mb-10 max-w-3xl mx-auto leading-relaxed font-light">
          Chega de perder horas e horas corrigindo erros infinitos. Descubra o método para gerar análises complexas em apenas 15 minutos
        </p>
        
        <div className="flex justify-center">
          <Button onClick={handleScrollToCheckout} subtext="Acesso Imediato">
            QUERO ECONOMIZAR 8H/DIA
          </Button>
        </div>

        {/* Hero Visual Abstract */}
        <div className="mt-20 relative mx-auto max-w-4xl">
           <div className="absolute -inset-1 bg-gradient-to-r from-brand-green to-blue-600 rounded-2xl blur opacity-20"></div>
           <div className="relative glass-card rounded-2xl p-4 border border-white/10 bg-black/80">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-4 px-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="ml-4 text-xs text-zinc-500 font-mono">Seus resultados após o curso</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-zinc-900/50 rounded-lg p-4 h-32 flex flex-col justify-between border border-white/5">
                  <div className="text-zinc-500 text-sm">Qualidade</div>
                  <div className="text-2xl font-bold text-white">+ 142%</div>
                  <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-brand-green h-full w-[70%]"></div>
                  </div>
                </div>
                <div className="bg-zinc-900/50 rounded-lg p-4 h-32 flex flex-col justify-between border border-white/5">
                  <div className="text-zinc-500 text-sm">Tempo Economizado</div>
                  <div className="text-2xl font-bold text-white">5h/dia</div>
                   <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-blue-500 h-full w-[85%]"></div>
                  </div>
                </div>
                <div className="bg-zinc-900/50 rounded-lg p-4 h-32 flex flex-col justify-between border border-white/5">
                  <div className="text-zinc-500 text-sm">Erros Manuais</div>
                  <div className="text-2xl font-bold text-white">0%</div>
                   <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-purple-500 h-full w-[10%]"></div>
                  </div>
                </div>
              </div>
           </div>
        </div>
      </Section>

      {/* SEÇÃO 2: A DOR / PROBLEMA */}
      <Section className="bg-zinc-900/30">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-brand-green font-bold tracking-wider uppercase mb-2 text-sm">O Cenário Atual</h3>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Você se sente um "Formatador de Células" em vez de um Profissional Estratégico?
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-6">
              Sejamos honestos. A ferramenta mais poderosa do mundo dos negócios (os dados) se tornou o seu maior pesadelo.
            </p>
            <p className="text-zinc-400 leading-relaxed mb-6">
              A verdade é dura: Se você ainda gasta 3 horas fazendo PROCVs para cá e pra lá ou se matando de fazer tudo na mão, você está jogando tempo, dinheiro (e vida) fora.
            </p>
            <p className="text-white font-semibold italic border-l-4 border-brand-green pl-4">
              Mas a culpa não é sua. Ninguém te contou que as regras mudaram.
            </p>
          </div>
          <div className="grid gap-4">
            {[
              "Perder noites e fins de semana tentando cruzar planilhas que não batem.",
              "O desespero de ver um erro #REF! cinco minutos antes da reunião.",
              "A sensação de ser um robô, fazendo o trabalho braçal de relatórios idênticos",
              "Ser cobrado por \"agilidade\", mas no modelo atual, é impossível fazer mais rápido"
            ].map((item, idx) => (
              <Card key={idx} className="flex items-start gap-4 hover:border-red-500/30 group">
                <div className="mt-1 min-w-[24px]">
                  <XCircle className="w-6 h-6 text-red-500 group-hover:scale-110 transition-transform" />
                </div>
                <p className="text-zinc-300">{item}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* SEÇÃO 3: A NOVA OPORTUNIDADE / SOLUÇÃO */}
      <Section>
        {/* TÍTULO */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            O trabalho Manual Morreu. <br />
            Bem-vindo à Era dos <span className="text-gradient-green">"Dados Sob Comando"</span>.
          </h2>
        </div>

        {/* IMAGEM */}
        <div className="relative my-12 group max-w-md mx-auto">
          <div className="absolute -inset-2 bg-gradient-to-r from-brand-green/20 to-blue-600/20 rounded-2xl blur-xl opacity-30 transition-opacity"></div>
          <img 
            src="https://ninjadoexcel.com.br/wp-content/uploads/2025/12/Curso-IA-para-Analise-de-Dados.jpg" 
            alt="Dashboard AI" 
            className="relative w-full aspect-square object-cover rounded-2xl shadow-2xl border border-white/10 transition-all duration-700"
          />
        </div>

        {/* TEXTO + GRID */}
        <div className="max-w-6xl mx-auto">
          <p className="text-zinc-400 text-lg mb-12 text-center">
            Imagine um cenário diferente. Isso não é mágica. Isso é o SMART DADOS AI.
          </p>

          <div className="grid md:grid-cols-2 gap-12 text-left items-start">
            <div className="space-y-4">
              <p className="text-zinc-300 leading-relaxed text-lg">
                São 9h da manhã. Você recebe um arquivo CSV bagunçado com 50.000 linhas de vendas. Em vez de abrir o Excel e começar a sofrer, você arrasta esse arquivo para a Inteligência Artificial e digita um simples comando.
              </p>
              <p className="text-zinc-400 italic">
                Você acabou de fazer o trabalho de um dia inteiro, enquanto tomava seu primeiro gole de café.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-bold text-white mb-4">
                Em poucos minutos:
              </h4>
              <ul className="space-y-4">
                {[
                  "A base está limpa e organizada.",
                  "Os principais insights e indicadores foram identificados.",
                  "A projeção para o próximo mês está pronta.",
                  "Dashboard executivo foi gerado para você mostrar na apresentação"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-brand-green flex-shrink-0" />
                    <span className="text-zinc-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* CTA CENTRALIZADO NA PÁGINA */}
        <div className="mt-16 flex flex-col items-center">
          <Button onClick={handleScrollToCheckout} subtext="Acesso Imediato">
            QUERO ECONOMIZAR 8H/DIA
          </Button>
        </div>
      </Section>


      {/* SEÇÃO 4: O PRODUTO */}
      <Section className="bg-zinc-900/20 border-y border-white/5">
        <div className="max-w-4xl mx-auto text-center">
           <h2 className="text-3xl md:text-5xl font-bold mb-4">
             Apresentando: <br />
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-teal-400">
               O Curso SMART DADOS AI
             </span>
           </h2>

           <div className="relative my-12 flex justify-center">
              <div className="absolute inset-0 bg-brand-green/10 blur-[80px] rounded-full w-3/4 mx-auto"></div>
              <div className="relative z-10 w-full max-w-2xl">
                 <img 
                    src="https://ninjadoexcel.com.br/wp-content/uploads/2025/12/Curso-Analise-de-Dados-com-IA.png" 
                    alt="Curso Smart Dados AI Mockup"
                    className="rounded-xl shadow-2xl border border-white/10 mx-auto"
                 />
              </div>
           </div>
           
           <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
             O método passo a passo para transformar qualquer profissional em um Analista de Dados de Elite, sem precisar aprender fórmulas complexas e avançadas.
           </p>

           <div className="grid md:grid-cols-3 gap-6 text-left">
              <Card className="flex flex-col gap-4">
                <div className="bg-brand-green/10 p-3 rounded-lg h-fit w-fit">
                  <TrendingUp className="w-6 h-6 text-brand-green" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Foco em Negócios</h3>
                  <p className="text-sm text-zinc-400">Não é sobre "Planilhas", é sobre encontrar insights poderosos que crescem faturamento e aumentam margens.</p>
                </div>
              </Card>

              <Card className="flex flex-col gap-4">
                <div className="bg-blue-500/10 p-3 rounded-lg h-fit w-fit">
                  <Zap className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Velocidade Extrema</h3>
                  <p className="text-sm text-zinc-400">Aprenda a usar as Principais IAs como ChatGPT, Gemini, Claude AI para processar arquivos em instantes.</p>
                </div>
              </Card>

              <Card className="flex flex-col gap-4">
                <div className="bg-purple-500/10 p-3 rounded-lg h-fit w-fit">
                  <MessageSquare className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Poder da Pergunta</h3>
                  <p className="text-sm text-zinc-400">Não decore sintaxes de funções. Aprenda a usar prompts para fazer a IA trabalhar para você.</p>
                </div>
              </Card>
           </div>
        </div>
      </Section>

      {/* SEÇÃO 5: O STACK (A OFERTA IRRESISTÍVEL) */}
      <Section id="stack">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Veja tudo o que você receberá de imediato
          </h2>
          <p className="text-zinc-400">Ao garantir sua vaga hoje</p>
        </div>

        <div className="flex flex-col gap-6 max-w-5xl mx-auto">
          {/* Main Course */}
          <Card className="flex flex-col md:flex-row gap-6 items-center relative overflow-hidden bg-gradient-to-r from-zinc-900 to-zinc-900/50 border border-brand-green/30">
            <div className="absolute top-0 right-0 bg-brand-green text-black text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
              CORE
            </div>
            <div className="bg-zinc-800/50 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
              <Database className="w-8 h-8 text-brand-green" />
            </div>
            <div className="flex-grow text-center md:text-left">
              <h3 className="text-xl font-bold mb-2 text-white">
                O CURSO: Smart Dados AI (Fast Track)
              </h3>
              <p className="text-zinc-400 text-sm">
                Curso completo, direto ao ponto, para assistir hoje e aplicar amanhã.
              </p>
            </div>
            <div className="text-center md:text-right flex-shrink-0 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 w-full md:w-auto">
              <p className="text-zinc-500 text-sm">Valor Separado</p>
              <p className="text-xl font-bold text-zinc-300 line-through decoration-red-500">
                R$ 400,00
              </p>
            </div>
          </Card>

          {/* BÔNUS 1 */}
          <Card className="flex flex-col md:flex-row gap-6 items-center relative overflow-hidden bg-gradient-to-r from-zinc-900 to-zinc-900/50 border border-purple-500/30">
            <div className="absolute top-0 right-0 bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
              BÔNUS #1
            </div>
            <div className="bg-zinc-800/50 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
              <Brain className="w-8 h-8 text-purple-400" />
            </div>
            <div className="flex-grow text-center md:text-left">
              <h3 className="text-xl font-bold mb-2 text-white">
                A Caixa Preta de Prompts
              </h3>
              <p className="text-zinc-400 text-sm">
                Biblioteca validada de prompts prontos para copiar e colar.
              </p>
            </div>
            <div className="text-center md:text-right flex-shrink-0 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 w-full md:w-auto">
              <p className="text-zinc-500 text-sm">Valor Separado</p>
              <p className="text-xl font-bold text-zinc-300 line-through decoration-red-500">
                R$ 200,00
              </p>
            </div>
          </Card>

          {/* BÔNUS 2 */}
          <Card className="flex flex-col md:flex-row gap-6 items-center relative overflow-hidden bg-gradient-to-r from-zinc-900 to-zinc-900/50 border border-blue-500/30">
            <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
              BÔNUS #2
            </div>
            <div className="bg-zinc-800/50 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
              <BarChart3 className="w-8 h-8 text-blue-400" />
            </div>
            <div className="flex-grow text-center md:text-left">
              <h3 className="text-xl font-bold mb-2 text-white">
                Dashboards Instantâneos
              </h3>
              <p className="text-zinc-400 text-sm">
                Gere gráficos e dashboards interativos com IA.
              </p>
            </div>
            <div className="text-center md:text-right flex-shrink-0 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 w-full md:w-auto">
              <p className="text-zinc-500 text-sm">Valor Separado</p>
              <p className="text-xl font-bold text-zinc-300 line-through decoration-red-500">
                R$ 200,00
              </p>
            </div>
          </Card>

          {/* BÔNUS 3 */}
          <Card className="flex flex-col md:flex-row gap-6 items-center relative overflow-hidden bg-gradient-to-r from-zinc-900 to-zinc-900/50 border border-yellow-500/30">
            <div className="absolute top-0 right-0 bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
              BÔNUS #3
            </div>
            <div className="bg-zinc-800/50 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-8 h-8 text-yellow-400" />
            </div>
            <div className="flex-grow text-center md:text-left">
              <h3 className="text-xl font-bold mb-2 text-white">
                Escudo Anti-Pressão (Chefe Chat)
              </h3>
              <p className="text-zinc-400 text-sm">
                Prompts prontos para responder perguntas difíceis em reuniões.
              </p>
            </div>
            <div className="text-center md:text-right flex-shrink-0 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 w-full md:w-auto">
              <p className="text-zinc-500 text-sm">Valor Separado</p>
              <p className="text-xl font-bold text-zinc-300 line-through decoration-red-500">
                R$ 150,00
              </p>
            </div>
          </Card>
        </div>
      </Section>

      {/* SEÇÃO 6: ANCORAGEM E PREÇO */}
      <Section id="pricing">
        <div className="max-w-3xl mx-auto">
          <div className="glass-card rounded-3xl p-8 md:p-12 text-center border-brand-green/30 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-green/20 blur-[80px] rounded-full pointer-events-none" />

            <p className="text-zinc-400 mb-2">
              Se você fosse comprar tudo separadamente:
            </p>
            <p className="text-2xl text-zinc-500 line-through mb-8">
              R$ 950,00
            </p>

            <p className="text-white text-lg mb-4">
              Hoje, o pacote completo sai por:
            </p>

            <div className="mb-8">
              <p className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-2">
                12x <span className="text-gradient-green">R$ 10,03</span>
              </p>
              <p className="text-zinc-400 text-lg">ou R$ 97,00 à vista</p>
            </div>

            <a
              href="https://swiy.co/smart-dados-ai-fbads"
              target="_blank"
              rel="noopener noreferrer"
              className="block max-w-md mx-auto"
            >
            <Button
              fullWidth
              subtext="Compra 100% Segura e Acesso Imediato"
              className="text-sm md:text-base"
            >
              QUERO ECONOMIZAR 8H/DIA
            </Button>
            </a>

            <div className="flex justify-center items-center gap-4 mt-6 text-xs text-zinc-500">
              <span className="flex items-center gap-1">
                <Lock className="w-3 h-3" /> Pagamento Seguro
              </span>
              <span className="flex items-center gap-1">
                <Zap className="w-3 h-3" /> Acesso Imediato
              </span>
            </div>
          </div>
        </div>
      </Section>


      {/* NEW SECTION: DEPOIMENTOS */}
      <Section className="bg-zinc-900/30">
        <div className="text-center mb-12">
           <h2 className="text-3xl font-bold">O que estão falando por aí</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
           {[
             { name: "Pedro Henrique", text: "Cara, aquele prompt de limpar base suja salvou minha vida hoje. Fiz em 10 min o que ia levar a tarde toda." },
             { name: "Lucas Matias", text: "Sem enrolação. Assisti as aulas de manhã e já usei na reunião das 14h. Top." },
             { name: "Juliana Cardoso Souza", text: "Finalmente consegui analisar meus dados sem ter que ficar decorando fórmula. Sensacional." },
             { name: "André Satyro", text: "Só pela parte de analisar o fluxo de caixa pelo celular já valeu o investimento. Recomendo." },
             { name: "Tiago Fontes Orvalho", text: "Confesso que duvidei que fosse tão rápido, mas o negócio funciona mesmo. O Excel ficou obsoleto rs." },
           ].map((depo, i) => (
             <Card key={i} className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <img 
                    src={`https://picsum.photos/seed/${depo.name.replace(' ', '')}/100/100`} 
                    alt={depo.name}
                    className="w-12 h-12 rounded-full border border-white/20"
                  />
                  <div>
                    <h4 className="font-bold text-white text-sm">{depo.name}</h4>
                    <div className="flex text-brand-green text-xs">
                       {'★'.repeat(5)}
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <Quote className="w-8 h-8 text-white/10 absolute -top-2 -left-2 transform -scale-x-100" />
                  <p className="text-zinc-400 text-sm relative z-10 italic pl-4">"{depo.text}"</p>
                </div>
             </Card>
           ))}
        </div>
      </Section>

      {/* NEW SECTION: CERTIFICADO */}
      <Section className="text-center">
        <h2 className="text-3xl font-bold mb-4">CURSO COM CERTIFICADO DE CONCLUSÃO</h2>
        <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">Este certificado é RECONHECIDO em todo Brasil e validado por centenas de empresas.</p>
        
        <div className="flex justify-center">
             <img 
               src="https://pages.greatpages.com.br/lp.gruponinja.com.br-od-curso-excel-completo/1761357458/imagens/desktop/511046_1_176045531768ee6a955e0ca536144065.png" 
               alt="Certificado de Conclusão Smart Dados AI"
               className="rounded-xl shadow-2xl border border-white/10"
             />
        </div>
      </Section>

      {/* SEÇÃO 7: QUEM SOU EU */}
      <Section className="bg-zinc-100 text-zinc-900">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-12">

          {/* IMAGEM */}
          <div className="w-full md:w-1/3 flex justify-center">
            <div className="relative max-w-[110px] md:max-w-full mb-3 md:mb-0">
              <img 
                src="https://ninjadoexcel.com.br/wp-content/uploads/2025/12/Design-sem-nome-26-e1766015457827.png"
                alt="Edson Cavalcante" 
              />
            </div>
          </div>

          {/* TEXTO */}
          <div className="w-full md:w-2/3">
            <div className="flex items-center gap-4 mb-3 md:mb-6">
              <div className="w-12 h-12 bg-black border border-zinc-200 rounded-full flex items-center justify-center">
                <span className="font-black text-white text-xl">N</span>
              </div>
              <h3 className="text-2xl font-bold">Sobre o Grupo Ninja</h3>
            </div>

            <p className="text-lg text-zinc-600 mb-4 md:mb-6 leading-relaxed">
              Sou Edson Cavalcante, fundador do Grupo Ninja. O Grupo Ninja foi fundado em 2014 e nosso foco é transformar pessoas em NINJAS em ferramentas que alavancam a carreira.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Alunos Matriculados", value: "+ 157.481" },
                { label: "Acessos no Portal", value: "+ 28 MILHÕES" },
                { label: "Views no Youtube", value: "+ 43 MILHÕES" },
                { label: "Empresas Atendidas", value: "+ 1.000" }
              ].map((stat, i) => (
                <div key={i} className="border-l-2 border-brand-green pl-4">
                  <p className="text-2xl font-bold text-zinc-900">{stat.value}</p>
                  <p className="text-sm text-zinc-500">{stat.label}</p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm text-zinc-400 bg-black p-4 rounded-lg inline-block border border-zinc-800">
              <span className="text-brand-green font-bold">Microsoft</span> — Escolhido pela Microsoft para ser um criador de conteúdo parceiro, através do programa 365 Creators.
            </p>
          </div>

        </div>
      </Section>

      {/* SEÇÃO 8: GARANTIA */}
      <Section>
        <div className="max-w-4xl mx-auto text-center">
           <div className="w-24 h-24 mx-auto bg-gradient-to-br from-brand-green to-emerald-800 rounded-full flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(46,204,113,0.3)]">
              <Award className="w-12 h-12 text-white" />
           </div>
           
           <h3 className="text-3xl font-bold mb-6">Garantia Blindada de 7 Dias</h3>
           
           <p className="text-xl text-zinc-300 mb-10 leading-relaxed max-w-2xl mx-auto">
             Entre, assista às aulas e teste os prompts da Caixa Preta. Se em 7 dias você não sentir que está economizando horas 
             de trabalho e tendo insights mais inteligentes, devolvemos <span className="text-gradient-green">100% do seu dinheiro.</span>
             Sem perguntas, sem letras miúdas.
           </p>
           
           <Button onClick={handleScrollToCheckout} subtext="Acesso Imediato">
             QUERO ECONOMIZAR 8H/DIA
           </Button>
        </div>
      </Section>

      {/* SEÇÃO 9: FAQ */}
      <Section className="bg-zinc-900/20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Perguntas Frequentes</h2>
          <div className="space-y-2">
            {[
              {
                q: "Preciso saber Excel ou Google Sheets para fazer esse curso?",
                a: "Não! O objetivo é justamente te libertar das funções complexas. Se você sabe o básico (abrir um arquivo), você está pronto."
              },
              {
                q: "Funciona para version gratuita do ChatGPT?",
                a: "O curso foca nas melhores ferramentas. Ensinamos como extrair o máximo das versões gratuitas e mostramos o poder das versões pagas."
              },
              {
                q: "Quais formas de pagamento?",
                a: "Parcelamento em Cartão de crédito ou no PIX à vista."
              },
              {
                q: "Qual o tempo de acesso ao curso?",
                a: "1 ano de acesso (12 meses)"
              },
              {
                q: "Quanto tempo para assistir o curso?",
                a: "O método é \"Fast Track\". Em uma tarde você consome o conteúdo e já começa a aplicar."
              },
              {
                q: "Quero falar com o time do Grupo Ninja, como faço?",
                a: "Você pode chamar no Whatsapp (11) 91307-0303 ou pode chamar no nosso instagram @gruponinja_"
              },
              {
                q: "Qual garantia tenho? Se eu não gostar?",
                a: "Após o pagamento, você tem 7 dias para solicitar o reembolso. O processo é Simples e Prático. Sem letras miúdas."
              }
            ].map((faq, i) => (
              <AccordionItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </Section>

      {/* SEÇÃO 10: CONVITE FINAL (ANTIGO FOOTER) */}
      <footer className="py-20 border-t border-white/10 bg-black text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-green/5 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Você tem dois caminhos:</h2>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
             <Card className="bg-red-950/20 border-red-900/30">
               <p className="text-red-200">Continuar perdendo horas formatando células e chegar em casa exausto.</p>
             </Card>
             <Card className="bg-brand-green/10 border-brand-green/30">
               <p className="text-brand-green">Clicar no botão abaixo, dominar a IA e se tornar o profissional mais estratégico da sua empresa.</p>
             </Card>
          </div>

          <Button onClick={handleScrollToCheckout}>
            QUERO ECONOMIZAR 8H/DIA
          </Button>
        </div>
      </footer>

      {/* SEÇÃO 11: LEGAL E COPYRIGHT (NOVA SEÇÃO SEPARADA) */}
      <Section darker className="border-t border-white/5 py-12">
          <p className="text-zinc-600 text-sm text-center leading-relaxed max-w-4xl mx-auto">
            Copyright © Ninja do Excel (Grupo Ninja) – Todos os direitos reservados
          <br /><br />
            CNPJ 29.320.577/0001-62 – Ubuntu Educação BR
          <br />
            Nº CNAE: 8.02/103919/1551 – Ensino de Informática – Software e Hardware
          <br />
            Certificado Reconhecido em todo Território Nacional
          <br /><br />
            Microsoft Excel, Microsoft Power BI e outros produtos Office, são marcas registradas
          <br />
            ou marcas comerciais da Microsoft Corporation nos Estados Unidos e/ou em outros países.
        </p>
      </Section>

    </div>
  );
};

export default App;