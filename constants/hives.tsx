export const hives = [
    {
        id: "1",
        name: "Hive Técnico",
        icon: "Brain",
        gradient: "from-blue-500 to-indigo-600",
        gradientStyle: "linear-gradient(135deg, #3B82F6, #6366F1)",
        description: "Análise de price action, padrões gráficos e indicadores técnicos com validação cruzada proprietária.",
    },
    {
        id: "2",
        name: "Hive Sentimento",
        icon: "Pulse",
        gradient: "from-purple-500 to-pink-500",
        gradientStyle: "linear-gradient(135deg, #A855F7, #EC4899)",
        description: "Processamento de sentimento de mercado via social media, news aggregation e análise de fear/greed em tempo real.",
    },
    {
        id: "3",
        name: "Hive On-Chain",
        icon: "Database",
        gradient: "from-emerald-500 to-teal-500",
        gradientStyle: "linear-gradient(135deg, #10B981, #14B8A6)",
        description: "Monitoramento de métricas on-chain incluindo whale movements, exchange flows e network activity.",
    },
    {
        id: "4",
        name: "Hive Momentum",
        icon: "Lightning",
        gradient: "from-orange-500 to-amber-500",
        gradientStyle: "linear-gradient(135deg, #F97316, #F59E0B)",
        description: "Detecção de momentum shifts, volume analysis e identificação de breakouts com precisão algorítmica.",
    },
    {
        id: "5",
        name: "Hive Risco",
        icon: "Fingerprint",
        gradient: "from-red-500 to-rose-500",
        gradientStyle: "linear-gradient(135deg, #EF4444, #F43F5E)",
        description: "Avaliação contínua de risk/reward, position sizing e stop-loss optimization baseado em volatilidade.",
    },
    {
        id: "6",
        name: "Hive Macro",
        icon: "ChartPieSlice",
        gradient: "from-cyan-500 to-blue-500",
        gradientStyle: "linear-gradient(135deg, #06B6D4, #3B82F6)",
        description: "Análise de correlações macro, impacto de events econômicos e tendências de longo prazo do mercado.",
    },
    {
        id: "7",
        name: "Hive Secreto",
        icon: "Cube",
        gradient: "from-gray-500 to-gray-700",
        gradientStyle: "linear-gradient(135deg, #6B7280, #374151)",
        description: "Este Hive opera em camadas que poucos conhecem. Disponível apenas para parceiros institucionais.",
        isSecret: true,
    },
];

export const hivePipeline = [
    { step: 1, name: "Geração", description: "Análises iniciais" },
    { step: 2, name: "Validação", description: "Verificação de consistência" },
    { step: 3, name: "Refinamento", description: "Aprimoramento" },
    { step: 4, name: "Confirmação", description: "Output final" },
];

export const stats = [
    { value: 26, suffix: "", label: "Agentes IA Especializados", description: "Análise multi-dimensional" },
    { value: 94, suffix: "%", label: "Taxa de Precisão", description: "Validação proprietária" },
    { value: 7, suffix: "", label: "Hives Paralelos", description: "Arquitetura hierárquica" },
    { value: 99.9, suffix: "%", label: "Uptime", description: "Alta disponibilidade" },
];
