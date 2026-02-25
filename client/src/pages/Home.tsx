import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Shield, AlertTriangle, Lock, Eye, Zap } from "lucide-react";

export default function Home() {
  const whatsappNumber = "5511976265661";
  const whatsappMessage = "Olá! Gostaria de contratar a consultoria de cibersegurança e proteção contra golpes.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-blue-500/20">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="font-display text-2xl font-bold flex items-center gap-2">
            <Shield className="w-8 h-8 text-blue-400" />
            <span>CyberShield</span>
          </div>
          <a
            href={whatsappLink}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            Contratar
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block bg-red-500/20 border border-red-500/50 rounded-lg px-4 py-2 mb-6">
            <span className="text-red-300 font-semibold text-sm">⚠️ 90% dos ataques começam com falha humana</span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Seu Negócio está <span className="text-red-400">Vulnerável</span> a Golpes?
          </h1>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Phishing, fraudes via PIX, engenharia social. Os criminosos não atacam seu sistema—eles atacam suas pessoas. Proteja sua equipe agora.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={whatsappLink}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors text-center"
            >
              Diagnosticar Vulnerabilidades
            </a>
            <button className="border-2 border-blue-400/50 hover:border-blue-400 text-blue-300 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
              Ver Demonstração
            </button>
          </div>
        </div>
        <div className="hidden md:block">
          <div className="bg-gradient-to-br from-red-900/30 to-blue-900/30 border border-red-500/30 rounded-2xl p-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4 pb-6 border-b border-red-500/20">
                <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Prejuízo Médio</h3>
                  <p className="text-gray-400">R$ 50.000+ por ataque bem-sucedido</p>
                </div>
              </div>
              <div className="flex items-start gap-4 pb-6 border-b border-red-500/20">
                <Eye className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Tempo de Resposta</h3>
                  <p className="text-gray-400">Média de 3 dias para detectar fraude</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Lock className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Solução</h3>
                  <p className="text-gray-400">Consultoria + Treinamento em 1 dia</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O Problema */}
      <section className="py-20 border-t border-blue-500/20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-16">
            Os Ataques Mais Comuns
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 bg-slate-800/50 border-red-500/30 hover:border-red-500/60 transition-colors">
              <div className="bg-red-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <AlertTriangle className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="font-semibold text-xl mb-3">Phishing</h3>
              <p className="text-gray-400 mb-4">
                E-mails falsos que imitam bancos, fornecedores ou colegas para roubar senhas e dados financeiros.
              </p>
              <p className="text-sm text-red-300">
                <strong>Risco:</strong> Acesso não autorizado a contas e sistemas críticos
              </p>
            </Card>

            <Card className="p-8 bg-slate-800/50 border-red-500/30 hover:border-red-500/60 transition-colors">
              <div className="bg-orange-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="font-semibold text-xl mb-3">Smishing & Vishing</h3>
              <p className="text-gray-400 mb-4">
                Golpes via SMS ou chamadas telefônicas usando IA para clonar vozes e criar urgência.
              </p>
              <p className="text-sm text-orange-300">
                <strong>Risco:</strong> Transferências fraudulentas e roubo de identidade
              </p>
            </Card>

            <Card className="p-8 bg-slate-800/50 border-red-500/30 hover:border-red-500/60 transition-colors">
              <div className="bg-yellow-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="font-semibold text-xl mb-3">Pretexting</h3>
              <p className="text-gray-400 mb-4">
                Criminoso cria uma história convincente e assume uma identidade falsa para ganhar confiança.
              </p>
              <p className="text-sm text-yellow-300">
                <strong>Risco:</strong> Vazamento de informações confidenciais
              </p>
            </Card>

            <Card className="p-8 bg-slate-800/50 border-red-500/30 hover:border-red-500/60 transition-colors">
              <div className="bg-purple-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="font-semibold text-xl mb-3">Fraude PIX</h3>
              <p className="text-gray-400 mb-4">
                Manipulação de funcionários para autorizar transferências para contas de criminosos.
              </p>
              <p className="text-sm text-purple-300">
                <strong>Risco:</strong> Perda imediata de dinheiro do caixa
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* A Solução */}
      <section className="py-20 bg-blue-900/30 border-t border-blue-500/20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-6">
            Nossa Consultoria de Cibersegurança
          </h2>
          <p className="text-center text-gray-300 text-xl mb-16 max-w-2xl mx-auto">
            Diagnóstico profissional + Treinamento prático para blindar sua equipe contra engenharia social
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-slate-800/50 border border-blue-500/30 rounded-xl p-8">
              <div className="bg-blue-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="font-semibold text-lg mb-3">Fase 1: Diagnóstico</h3>
              <p className="text-gray-400">
                Auditoria de vulnerabilidades humanas. Testamos sua equipe com ataques simulados para identificar fraquezas.
              </p>
            </div>

            <div className="bg-slate-800/50 border border-blue-500/30 rounded-xl p-8">
              <div className="bg-blue-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="font-semibold text-lg mb-3">Fase 2: Treinamento</h3>
              <p className="text-gray-400">
                Capacitação prática da equipe. Ensinamos a reconhecer e responder corretamente a cada tipo de ataque.
              </p>
            </div>

            <div className="bg-slate-800/50 border border-blue-500/30 rounded-xl p-8">
              <div className="bg-blue-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="font-semibold text-lg mb-3">Fase 3: Proteção</h3>
              <p className="text-gray-400">
                Manual de resposta a incidentes. Documentação clara sobre como agir em caso de ataque real.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-900/40 to-blue-900/40 border border-green-500/30 rounded-xl p-8">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-green-400" />
              O que você recebe:
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Relatório de vulnerabilidades detectadas</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Treinamento interativo da equipe</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Manual de resposta a incidentes</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Suporte por 30 dias após implementação</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 border-t border-blue-500/20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Investimento Acessível
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Uma consultoria que se paga na primeira semana ao evitar um único ataque bem-sucedido
          </p>

          <Card className="max-w-md mx-auto p-12 bg-gradient-to-br from-blue-600 to-blue-800 border-blue-400/50">
            <h3 className="font-display text-3xl font-bold mb-4">Consultoria Completa</h3>
            <div className="text-6xl font-bold mb-2">R$ 500</div>
            <p className="text-blue-200 mb-8">Diagnóstico + Treinamento + Manual</p>
            
            <div className="space-y-3 mb-8 text-left">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-300" />
                <span>Auditoria de vulnerabilidades</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-300" />
                <span>Testes simulados com sua equipe</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-300" />
                <span>Treinamento prático</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-300" />
                <span>30 dias de suporte</span>
              </div>
            </div>

            <a
              href={whatsappLink}
              className="w-full bg-white text-blue-700 hover:bg-gray-100 py-4 rounded-lg font-bold text-lg transition-colors block"
            >
              Contratar Agora
            </a>
          </Card>

          <p className="mt-12 text-gray-400 text-lg">
            Proteção contra perdas de até <strong className="text-green-400">R$ 100.000+</strong>
          </p>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 border-t border-blue-500/20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Não Espere o Ataque Acontecer
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Cada dia sem proteção é um risco crescente. Sua equipe é o elo mais fraco da segurança.
          </p>
          <a
            href={whatsappLink}
            className="inline-block bg-green-500 hover:bg-green-600 text-white px-12 py-4 rounded-lg font-bold text-lg transition-colors"
          >
            Fale Conosco no WhatsApp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-blue-500/20 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                <Shield className="w-6 h-6 text-blue-400" />
                CyberShield
              </h3>
              <p className="text-gray-400">
                Consultoria de cibersegurança focada em proteção contra engenharia social e golpes digitais.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Serviço</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Diagnóstico</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Treinamento</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Suporte</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href={whatsappLink} className="hover:text-blue-400 transition-colors">WhatsApp</a></li>
                <li><a href="mailto:contato@cybershield.com" className="hover:text-blue-400 transition-colors">Email</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-500/20 pt-8 text-center text-gray-500">
            <p>&copy; 2026 CyberShield. Proteção contra engenharia social.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
