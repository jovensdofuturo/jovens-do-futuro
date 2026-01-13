import React, { useState, useEffect } from 'react';
import {
    Activity,
    ShieldCheck,
    Users,
    CheckCircle,
    ArrowRight,
    TrendingUp,
    Target,
    Menu,
    X,
    ChevronRight,
    Database,
    Lock,
    Download
} from 'lucide-react';

// --- COMPONENTS ---

// 1. Navigation (Updated with Real Logo)
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a192f] shadow-lg py-3' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* LOGO INSERTION */}
                <div className="flex items-center gap-3 cursor-pointer">
                    <img
                        src="/logo-jovens-do-futuro.png"
                        alt="Jovens do Futuro Logo"
                        className="h-12 w-auto object-contain filter drop-shadow-[0_0_8px_rgba(249,115,22,0.3)]"
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                        }}
                    />
                    {/* Fallback Logo */}
                    <div className="hidden items-center gap-2">
                        <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">
                            <TrendingUp size={24} />
                        </div>
                        <span className="text-white font-bold text-xl tracking-tight">JOVENS DO <span className="text-orange-500">FUTURO</span></span>
                    </div>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    <a href="#solucao" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">A Plataforma</a>
                    <a href="#metodologia" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Metodologia</a>
                    <a href="#resultados" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Indicadores</a>
                    <button className="px-6 py-2 gradient-bg hover:opacity-90 text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-orange-500/20 text-sm">
                        Investir em Talentos
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-[#0a192f] border-t border-gray-800 absolute w-full p-6 flex flex-col space-y-4 shadow-xl">
                    <a href="#solucao" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">A Plataforma</a>
                    <a href="#metodologia" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">Metodologia</a>
                    <a href="#resultados" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">Indicadores</a>
                    <a href="#planos" onClick={() => setIsOpen(false)} className="text-orange-500 font-bold">Investir Agora</a>
                </div>
            )}
        </nav>
    );
};

// 2. Custom Radar Chart (Cleaner Version)
const RadarChart = () => {
    return (
        <div className="relative w-full max-w-[300px] h-[300px] mx-auto">
            <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl">
                {/* Background Grid */}
                {[20, 40, 60, 80].map(r => (
                    <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#e5e7eb" strokeWidth="1" />
                ))}
                <line x1="100" y1="20" x2="100" y2="180" stroke="#e5e7eb" strokeWidth="1" />
                <line x1="20" y1="100" x2="180" y2="100" stroke="#e5e7eb" strokeWidth="1" />
                <line x1="43" y1="43" x2="157" y2="157" stroke="#e5e7eb" strokeWidth="1" />
                <line x1="157" y1="43" x2="43" y2="157" stroke="#e5e7eb" strokeWidth="1" />

                {/* Labels */}
                <text x="100" y="15" textAnchor="middle" className="text-[8px] fill-gray-500 font-bold uppercase">Comunicação</text>
                <text x="185" y="80" textAnchor="middle" className="text-[8px] fill-gray-500 font-bold uppercase">Liderança</text>
                <text x="160" y="170" textAnchor="middle" className="text-[8px] fill-gray-500 font-bold uppercase">Resiliência</text>
                <text x="40" y="170" textAnchor="middle" className="text-[8px] fill-gray-500 font-bold uppercase">Ética</text>
                <text x="15" y="80" textAnchor="middle" className="text-[8px] fill-gray-500 font-bold uppercase">Equipe</text>

                {/* Before Shape */}
                <polygon points="100,70 130,90 100,110 70,90 70,60 100,50" fill="rgba(156, 163, 175, 0.3)" stroke="#9ca3af" strokeWidth="2" />

                {/* After Shape */}
                <defs>
                    <linearGradient id="polyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f97316" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.5" />
                    </linearGradient>
                </defs>
                <polygon points="100,30 170,80 140,150 60,150 30,80 100,20" fill="url(#polyGradient)" stroke="#f97316" strokeWidth="2" className="animate-pulse" />

                {/* Points */}
                <circle cx="100" cy="20" r="3" fill="#f97316" />
                <circle cx="170" cy="80" r="3" fill="#f97316" />
                <circle cx="140" cy="150" r="3" fill="#f97316" />
                <circle cx="60" cy="150" r="3" fill="#f97316" />
                <circle cx="30" cy="80" r="3" fill="#f97316" />
            </svg>
            <div className="absolute bottom-0 w-full text-center">
                <div className="flex justify-center items-center space-x-4 text-xs">
                    <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-gray-400 mr-1"></span> Início</div>
                    <div className="flex items-center font-bold text-orange-600"><span className="w-2 h-2 rounded-full gradient-bg mr-1"></span> Evolução Atual</div>
                </div>
            </div>
        </div>
    );
};

// 3. Hero Section
const Hero = () => {
    return (
        <section className="relative bg-[#0a192f] pt-32 pb-20 overflow-hidden">

            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#112240] to-transparent opacity-50"></div>

            <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center">

                {/* Left Content */}
                <div className="lg:w-1/2 mb-12 lg:mb-0">
                    <div className="inline-block px-3 py-1 bg-orange-500/10 border border-orange-500/30 rounded-full mb-6">
                        <span className="text-orange-500 text-xs font-bold tracking-wider uppercase">Compliance & Impacto Social</span>
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
                        A Primeira Solução de Impacto Social com <span className="gradient-text">Gestão de Dados em Tempo Real.</span>
                    </h1>
                    <p className="text-gray-300 text-lg mb-8 leading-relaxed max-w-xl">
                        Cumpra suas metas ESG e Cotas de Patrocínio investindo na formação de jovens talentos com monitoramento total. Metodologia validada e indicadores auditáveis na palma da sua mão.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="px-8 py-4 gradient-bg hover:opacity-90 text-white rounded-lg font-bold shadow-lg shadow-orange-600/20 transition-all flex items-center justify-center">
                            Conheça a Plataforma de Gestão
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </button>
                        <button className="px-8 py-4 bg-transparent border border-gray-600 hover:border-white text-white rounded-lg font-semibold transition-all flex items-center justify-center">
                            Falar com Consultor
                        </button>
                    </div>
                </div>

                {/* Right Content - Mockup */}
                <div className="lg:w-1/2 relative lg:pl-10">
                    <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-700 transform lg:rotate-y-12 transition-transform duration-500 hover:scale-[1.02]">
                        <div className="bg-gray-100 px-4 py-3 border-b flex justify-between items-center">
                            <div className="flex space-x-2">
                                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Lock size={10} className="text-gray-400" />
                                <div className="text-xs font-semibold text-gray-500">Jovens do Futuro - Investor Area</div>
                            </div>
                        </div>

                        <div className="p-6 grid grid-cols-2 gap-4">
                            <div className="col-span-2 sm:col-span-1 bg-blue-50 p-4 rounded-lg border border-blue-100">
                                <p className="text-xs text-blue-600 font-bold uppercase mb-1">Taxa de Presença</p>
                                <div className="flex items-end space-x-2">
                                    <span className="text-3xl font-bold text-blue-900">98.2%</span>
                                    <span className="text-xs text-green-600 font-bold mb-1">▲ 2.1%</span>
                                </div>
                                <div className="w-full bg-blue-200 h-1 mt-2 rounded-full overflow-hidden">
                                    <div className="bg-blue-600 h-full w-[98%]"></div>
                                </div>
                            </div>

                            <div className="col-span-2 sm:col-span-1 bg-orange-50 p-4 rounded-lg border border-orange-100">
                                <p className="text-xs text-orange-600 font-bold uppercase mb-1">Evolução Soft Skills</p>
                                <div className="flex items-end space-x-2">
                                    <span className="text-3xl font-bold text-orange-900">+35%</span>
                                    <span className="text-xs text-green-600 font-bold mb-1">▲ vs. Mês Anterior</span>
                                </div>
                                <div className="w-full bg-orange-200 h-1 mt-2 rounded-full overflow-hidden">
                                    <div className="gradient-bg h-full w-[85%]"></div>
                                </div>
                            </div>

                            <div className="col-span-2 bg-gray-50 p-4 rounded-lg border border-gray-100 mt-2">
                                <div className="flex justify-between items-center mb-4">
                                    <p className="text-xs text-gray-500 font-bold">DESEMPENHO DA TURMA - Q4 2025</p>
                                    <button className="text-[10px] bg-white border px-2 py-1 rounded text-gray-600 flex items-center gap-1">
                                        <Download size={10} /> PDF
                                    </button>
                                </div>
                                <div className="flex items-end justify-between h-24 space-x-2">
                                    <div className="w-full bg-blue-200 rounded-t h-[40%]"></div>
                                    <div className="w-full bg-blue-300 rounded-t h-[60%]"></div>
                                    <div className="w-full bg-blue-400 rounded-t h-[50%]"></div>
                                    <div className="w-full bg-blue-500 rounded-t h-[80%]"></div>
                                    <div className="w-full gradient-bg rounded-t h-[95%] relative group shadow-lg shadow-orange-500/30">
                                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                            Meta Atingida
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="absolute -bottom-6 -right-4 bg-white p-4 rounded-lg shadow-xl border border-gray-100 w-48 hidden md:block animate-bounce-slow">
                        <div className="flex items-center space-x-3 mb-2">
                            <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden flex items-center justify-center">
                                <Users size={20} className="text-gray-400" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-900">Ana Souza</p>
                                <p className="text-[10px] text-green-600 font-bold">Pronta p/ Contratação</p>
                            </div>
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-[10px] text-gray-500">
                                <span>Comunicação</span>
                                <span className="font-bold text-blue-900">9.5</span>
                            </div>
                            <div className="w-full bg-gray-200 h-1 rounded-full"><div className="bg-blue-900 w-[95%] h-full rounded-full"></div></div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

// 4. Problem Section
const Problem = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-[#0a192f] mb-4">Investir no social não pode ser um tiro no escuro.</h2>
                    <p className="text-gray-600 text-lg">
                        A maioria das empresas quer ajudar, mas esbarra na "Caixa Preta" do terceiro setor: falta de rastreabilidade, relatórios manuais imprecisos e dificuldade em provar o ROI para o conselho.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { icon: <Activity className="text-red-500" />, title: "Dados Desconectados", desc: "Planilhas manuais que não mostram a evolução real do beneficiário." },
                        { icon: <ShieldCheck className="text-red-500" />, title: "Risco de Compliance", desc: "Dificuldade em auditar onde cada centavo do investimento foi aplicado." },
                        { icon: <Target className="text-red-500" />, title: "Talentos Perdidos", desc: "Sem métricas, você não identifica quem são os jovens prontos para sua empresa." }
                    ].map((item, idx) => (
                        <div key={idx} className="p-8 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow group">
                            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-200 transition-colors">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-[#0a192f] mb-3">{item.title}</h3>
                            <p className="text-gray-600">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// 5. Solution/Platform Section
const Solution = () => {
    return (
        <section id="solucao" className="py-20 bg-[#f8fafc] border-t border-gray-200">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-12">

                    <div className="lg:w-1/2">
                        <div className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold mb-4">
                            DIFERENCIAL COMPETITIVO
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold text-[#0a192f] mb-6">
                            Sua Empresa no Controle: <br />Dashboard ESG Exclusivo.
                        </h2>
                        <p className="text-gray-600 mb-8 text-lg">
                            Substituímos o relatório PDF anual por um painel de Business Intelligence Social. Acompanhe o desenvolvimento dos seus futuros colaboradores em tempo real.
                        </p>

                        <ul className="space-y-6">
                            {[
                                { title: "Monitoramento 360º", desc: "Frequência escolar, notas e engajamento no projeto atualizados semanalmente." },
                                { title: "Business Intelligence Social", desc: "Gere relatórios de impacto para seu Balanço Social com um clique." },
                                { title: "Auditabilidade Total", desc: "Dados financeiros e pedagógicos rastreáveis para sua segurança jurídica." }
                            ].map((feature, i) => (
                                <li key={i} className="flex items-start">
                                    <div className="mt-1 mr-4 text-orange-500 flex-shrink-0">
                                        <CheckCircle size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-[#0a192f]">{feature.title}</h4>
                                        <p className="text-gray-500 text-sm">{feature.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:w-1/2 w-full">
                        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 relative">
                            <div className="absolute top-0 right-0 gradient-bg text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                                Live Data
                            </div>
                            <div className="text-center mb-6">
                                <h3 className="text-lg font-bold text-gray-800">Evolução Socioemocional</h3>
                                <p className="text-xs text-gray-500">Comparativo: Início vs. Mês 6</p>
                            </div>

                            <RadarChart />

                            <div className="mt-6 p-4 bg-gray-50 rounded-lg flex items-center justify-between hover:bg-gray-100 cursor-pointer transition-colors">
                                <div className="flex items-center space-x-3">
                                    <div className="p-2 bg-blue-100 rounded-lg text-blue-700">
                                        <Database size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-700">Exportar Dados Brutos</p>
                                        <p className="text-[10px] text-gray-500">CSV, PDF ou API Integration</p>
                                    </div>
                                </div>
                                <ChevronRight className="text-gray-400" size={20} />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

// 6. Methodology & Impact Section
const Impact = () => {
    return (
        <section id="metodologia" className="py-20 bg-[#0a192f] text-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4">Formação Integral que Gera Dados Concretos</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Nossa metodologia de 21 módulos não apenas educa; ela alimenta a plataforma com inputs diários de performance, criando um perfil comportamental rico para sua contratação.
                    </p>
                </div>

                <div className="grid md:grid-cols-4 gap-8 text-center">
                    {[
                        { value: "75%", label: "Taxa de Presença", sub: "Monitorado via Login App" },
                        { value: "+30%", label: "Evolução Emocional", sub: "Testes Psicométricos" },
                        { value: "9.2", label: "NPS Médio", sub: "Satisfação dos Jovens" },
                        { value: "100%", label: "Compliance", sub: "Relatórios Auditáveis" }
                    ].map((kpi, i) => (
                        <div key={i} className="p-6 border border-gray-700 rounded-xl hover:border-orange-500 transition-colors group">
                            <div className="text-4xl lg:text-5xl font-bold text-white mb-2 gradient-text">{kpi.value}</div>
                            <div className="text-lg font-semibold text-gray-300 mb-1">{kpi.label}</div>
                            <div className="text-xs text-gray-500 uppercase tracking-wide">{kpi.sub}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// 7. Business Models
const BusinessModels = () => {
    return (
        <section id="planos" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-[#0a192f] mb-4">Escolha como sua empresa quer impactar</h2>
                    <p className="text-gray-600">Modelos flexíveis para atender seu orçamento de Marketing, RH ou Investimento Social.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <div className="p-8 bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-2 h-full bg-blue-900"></div>
                        <h3 className="text-2xl font-bold text-[#0a192f] mb-2">Cota de Patrocínio</h3>
                        <p className="text-gray-500 mb-6 text-sm">Ideal para visibilidade de marca e apoio institucional.</p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex items-center text-gray-700"><CheckCircle size={16} className="text-green-500 mr-2" /> Marca no material didático</li>
                            <li className="flex items-center text-gray-700"><CheckCircle size={16} className="text-green-500 mr-2" /> Acesso ao Dashboard Geral</li>
                            <li className="flex items-center text-gray-700"><CheckCircle size={16} className="text-green-500 mr-2" /> Relatório de Impacto Semestral</li>
                        </ul>
                        <button className="w-full py-3 border-2 border-[#0a192f] text-[#0a192f] font-bold rounded-lg hover:bg-[#0a192f] hover:text-white transition-colors">
                            Solicitar Proposta
                        </button>
                    </div>

                    <div className="p-8 bg-[#0a192f] text-white rounded-2xl shadow-xl transform md:-translate-y-4 relative overflow-hidden">
                        <div className="absolute top-0 right-0 gradient-bg text-white text-xs font-bold px-3 py-1 rounded-bl-lg">MAIS ESCOLHIDO</div>
                        <h3 className="text-2xl font-bold mb-2">Projeto Dedicado</h3>
                        <p className="text-gray-400 mb-6 text-sm">Turma exclusiva para formação da sua futura força de trabalho.</p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex items-center"><CheckCircle size={16} className="text-orange-500 mr-2" /> Turma exclusiva com sua marca</li>
                            <li className="flex items-center"><CheckCircle size={16} className="text-orange-500 mr-2" /> Dashboard Personalizado em Tempo Real</li>
                            <li className="flex items-center"><CheckCircle size={16} className="text-orange-500 mr-2" /> Preferência na contratação dos talentos</li>
                            <li className="flex items-center"><CheckCircle size={16} className="text-orange-500 mr-2" /> Ações de voluntariado corporativo</li>
                        </ul>
                        <button className="w-full py-3 gradient-bg hover:opacity-90 text-white font-bold rounded-lg transition-colors shadow-lg shadow-orange-600/30">
                            Falar com Especialista
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

// 8. Footer
const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center space-x-2 mb-4">
                            <TrendingUp className="text-orange-500" />
                            <span className="font-bold text-xl">JOVENS DO FUTURO</span>
                        </div>
                        <p className="text-gray-400 text-sm max-w-sm">
                            EdTech de Impacto Social (LTDA). Transformamos vidas através da educação e geramos valor para empresas através de dados.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>Política de Privacidade</li>
                            <li>Compliance LGPD</li>
                            <li>Transparência Fiscal</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Contato</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>contato@jovensdofuturo.com</li>
                            <li>Belo Horizonte, MG - Brasil</li>
                            <li>+55 31 99999-9999</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-xs text-gray-500">© 2026 Jovens do Futuro LTDA. Todos os direitos reservados.</p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <div className="px-2 py-1 border border-gray-700 rounded text-[10px] text-gray-400">ODS 4 ONU</div>
                        <div className="px-2 py-1 border border-gray-700 rounded text-[10px] text-gray-400">ODS 8 ONU</div>
                        <div className="px-2 py-1 border border-gray-700 rounded text-[10px] text-gray-400">LGPD OK</div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

// --- Main App Component ---
export default function App() {
    return (
        <div className="font-sans antialiased text-gray-900 bg-white selection:bg-orange-500 selection:text-white">
            <Navbar />
            <Hero />
            <Problem />
            <Solution />
            <Impact />
            <BusinessModels />
            <Footer />
        </div>
    );
}
