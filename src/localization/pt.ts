export const pt = {
  // General
  appName: 'Aplicativo de Quiz',

  // Navigation
  nav: {
    home: 'Início',
    categories: 'Categorias',
    mistakes: 'Erros',
    settings: 'Configurações',
    achievements: 'Conquistas',
    about: 'Sobre',
    contact: 'Contato',
    share: 'Compartilhar',
    dashboard: 'Painel',
    questions: 'Perguntas',
    chat: 'Chat de IA',
  },

  // Screens
  homeScreen: {
    welcome: 'Bem-vindo ao Quiz!',
    enterName: 'Digite seu nome para começar',
    placeholder: 'Seu nome',
    letsGo: 'Vamos lá!',
    subtitle: 'Teste seus conhecimentos e aprenda algo novo',
    or: 'Ou',
    importProgress: 'Importar Progresso',
    welcomeBack: 'Bem-vindo de volta',
    readyToLearn: 'Pronto para continuar sua jornada de aprendizado?',
    toReview: 'Para Revisar',
    categories: 'Categorias',
    continueLearning: 'Continuar Aprendendo',
    startLearning: 'Começar a Aprender',
    namePlaceholder: 'Digite seu nome',
  },
  dashboard: {
    title: 'Painel',
    welcome: 'Bem-vindo',
    subtitle: 'Continue sua jornada de aprendizado',
    categories: 'Categorias',
    questions: 'Perguntas',
    toReview: 'Para Revisar',
    learningPath: 'Caminho de Aprendizado',
    browseAll: 'Navegar por tudo',
    playAll: 'Jogar Todas as Perguntas',
    playAllDesc: 'Teste seus conhecimentos em todas as categorias',
    practice: 'Praticar',
    achievements: 'Conquistas',
    achievementsDesc: 'Acompanhe seu progresso e marcos',
    reviewMistakes: 'Revisar Erros',
    questionsToPractice: 'perguntas para praticar',
    communityTools: 'Comunidade e Ferramentas',
    aiAssistant: 'Assistente de IA',
    aiAssistantDesc: 'Obtenha ajuda com perguntas difíceis',
    customQuestions: 'Perguntas Personalizadas',
    customQuestionsDesc: 'Crie e gerencie seu próprio conteúdo',
    needsReviewOnly: 'Só a rever',
    examReady: 'prontas para exame',
    needsReview: 'a rever',
    allExamReady: 'Todas as perguntas estão prontas para o exame',
    allExamReadyDescription:
      'Bom trabalho. Mostre todas as perguntas se quiser continuar a praticar.',
    showAllQuestions: 'Mostrar todas as perguntas',
    examReadyProgress: 'Progresso para exame',
    reviewNow: 'Rever {{count}} agora',
  },
  categoriesScreen: {
    title: 'Categorias',
  },
  categoryScreen: {
    startQuiz: 'Iniciar Quiz',
    categoryNotFound: 'Categoria não encontrada',
  },
  quizScreen: {
    title: 'Quiz',
    next: 'Próximo',
    submit: 'Enviar',
    finishQuiz: 'Finalizar Quiz',
    understood: 'Entendido',
    currentStreak: 'Sequência Atual',
    bestStreak: 'Melhor Sequência',
    question: 'Pergunta',
    showExplanation: 'Mostrar Explicação',
    continueStreak: 'Continuar Sequência',
    loading: 'Carregando...',
    unsupportedQuestionType: 'Tipo de pergunta não suportado',
    examReady: 'Pronta para exame',
    streakProgress: 'Progresso: {{count}}/{{threshold}}',
    showHint: 'Mostrar dica',
    hint: 'Dica',
    close: 'Fechar',
  },
  resultsScreen: {
    title: 'Resultados',
    score: 'Sua Pontuação',
    correct: 'Correto',
    incorrect: 'Incorreto',
    playAgain: 'Jogar Novamente',
    backToCategories: 'Voltar às Categorias',
    streakOver: 'Sequência Encerrada!',
    questionsAnsweredCorrectly: 'Perguntas respondidas corretamente',
    newPersonalBest: 'Novo recorde pessoal!',
    personalBest: 'Recorde Pessoal',
    tryAgain: 'Tentar Novamente',
    explanation: 'Explicação',
    levelComplete: 'Nível {{level}} Concluído',
    greatJob: 'Excelente trabalho! Você dominou este nível.',
    keepPracticing: 'Continue praticando para melhorar sua pontuação!',
    incorrectAnswers: 'Respostas Incorretas: {{count}}',
    correctAnswers: 'Respostas Corretas: {{count}}',
    continue: 'Continuar',
    reviewMistakes: 'Revisar Erros',
    examReadyCount: 'Prontas para exame: {{count}}',
    needsReviewCount: 'A rever: {{count}}',
  },
  achievementsScreen: {
    title: 'Conquistas',
    points: 'Pontos',
    correctAnswers: 'Respostas Corretas',
    completed: 'Concluído',
    performanceByCategory: 'Desempenho por Categoria',
    questionsCount: '{{completed}}/{{total}} Perguntas',
    accuracy: '{{accuracy}}% Correto',
    noPerformance: 'Complete quizzes para ver seu desempenho!',
    practiceMistakes: 'Praticar Erros ({{count}})',
    unlocked: 'Desbloqueado',
    progress: 'Progresso',
  },
  achievements: {
    firstSteps: {
      title: 'Primeiros Passos',
      description: 'Complete sua primeira pergunta do quiz',
    },
    quizMaster: {
      title: 'Mestre do Quiz',
      description: 'Responda 50 perguntas corretamente',
    },
    speedDemon: {
      title: 'Demônio da Velocidade',
      description: 'Responda uma pergunta em menos de 5 segundos',
    },
    streakChampion: {
      title: 'Campeão de Sequência',
      description: 'Mantenha uma sequência de 7 dias',
    },
    categoryConqueror: {
      title: 'Conquistador de Categorias',
      description: 'Complete todas as perguntas em uma categoria',
    },
    perfectScore: {
      title: 'Pontuação Perfeita',
      description: 'Obtenha 100% em um quiz com 10+ perguntas',
    },
    dedicatedLearner: {
      title: 'Aprendiz Dedicado',
      description: 'Complete 100 perguntas',
    },
    mistakeMaster: {
      title: 'Mestre dos Erros',
      description: 'Revise e corrija 20 erros',
    },
    wellRounded: {
      title: 'Bem Arredondado',
      description: 'Complete quizzes em 3 categorias diferentes',
    },
  },
  achievementTiers: {
    bronze: 'Bronze',
    silver: 'Prata',
    gold: 'Ouro',
    platinum: 'Platina',
  },
  mistakesScreen: {
    title: 'Meus Erros',
    noMistakes: 'Você ainda não cometeu erros. Continue assim!',
    reviewMistakesInCategory: 'Revise seus erros em {{category}}',
    score: 'Pontuação',
    categories: 'Categorias',
    total: 'Total',
    practiceAllMistakes: 'Praticar Todos os Erros',
    wrongAnswers: 'Respostas Erradas',
  },
  settingsScreen: {
    title: 'Configurações',
    language: 'Idioma',
    theme: 'Tema',
    sound: 'Efeitos Sonoros',
    about: 'Sobre',
    import: 'Importar Progresso',
    export: 'Exportar Progresso',
    contact: 'Contate-nos',
    share: 'Compartilhar',
    reset: 'Redefinir Progresso',
    aiSettings: 'Configurações de IA',
    aiGenerationSettings: 'Configurações de Geração de IA',
    progressSummary: 'Resumo do Progresso',
    categories: 'Categorias',
    mistakes: 'Erros',
    lastUpdated: 'Última Atualização',
    darkMode: 'Modo Escuro',
    lightMode: 'Modo Claro',
    soundOn: 'Ligado',
    soundOff: 'Desligado',
  },
  aboutScreen: {
    title: 'Sobre',
    aboutApp: 'Sobre o Aplicativo',
    description1:
      'Este aplicativo ajuda você a aprender e testar seus conhecimentos através de quizzes interativos.',
    description2:
      'Acompanhe seu progresso, revise seus erros e melhore suas habilidades ao longo do tempo.',
    features: 'Principais Recursos',
    feature1: 'Quizzes interativos em várias categorias',
    feature2: 'Acompanhe seu progresso e conquistas',
    feature3: 'Revise e pratique seus erros',
    feature4: 'Assistência alimentada por IA para perguntas difíceis',
    feature5: 'Criação e gerenciamento de perguntas personalizadas',
    contact: 'Contate-nos',
    contactInfo:
      'Se você tiver alguma dúvida ou feedback, entre em contato conosco em support@quizapp.com',
  },
  contactScreen: {
    title: 'Contate-nos',
    getInTouch: 'Entre em Contato',
    description: 'Tem dúvidas ou feedback? Adoraríamos ouvir você!',
    name: 'Nome',
    email: 'E-mail',
    message: 'Mensagem',
    sendMessage: 'Enviar Mensagem',
    sending: 'Enviando...',
    successMessage: 'Sua mensagem foi enviada com sucesso!',
    errorMessage:
      'Ocorreu um erro ao enviar sua mensagem. Por favor, tente novamente.',
  },
  shareScreen: {
    title: 'Compartilhar',
    inviteFriends: 'Convidar Amigos',
    helpGrow:
      'Ajude-nos a crescer compartilhando o aplicativo com seus amigos!',
    copyLink: 'Copiar Link',
    successTitle: 'Sucesso!',
    successMessage: 'O aplicativo foi compartilhado com sucesso via {{method}}',
    errorTitle: 'Erro',
    errorMessage:
      'Falha ao compartilhar via {{method}}. Por favor, tente novamente.',
    backToDashboard: 'Voltar ao Painel',
  },
  chatScreen: {
    title: 'Assistente de IA',
    warning:
      'Aviso: Chave da API do Gemini não definida. Por favor, defina-a na aba de IA do Banco de Perguntas.',
    startConversation: 'Inicie uma conversa!',
    prompt:
      'Faça uma pergunta, envie uma imagem ou selecione uma categoria para contexto.',
    quizContext: 'Contexto do Quiz:',
    noContext: 'Sem Contexto',
    myMistakes: 'Meus Erros',
    typeMessage: 'Digite sua mensagem...',
    chatOptions: 'Opções de Chat',
    clearHistory: 'Limpar Histórico do Chat',
    startCall: 'Iniciar Chamada de Voz',
    sendMessage: 'Enviar mensagem',
    generatedImageAlt: 'imagem gerada',
    reviewMistakesPrompt:
      'Este é um teste que fiz e essas são todas as perguntas que errei, agora preciso que você me ajude a revisar e aprender com meus erros',
    categoryHelpPrompt:
      'Essas são perguntas da categoria {{category}}. Por favor, me ajude a aprender sobre os dados selecionados.',
  },
  difficultyScreen: {
    title: 'Escolher Dificuldade',
    noQuestions: 'Nenhuma pergunta disponível para esta categoria ainda.',
    questionsAvailable: 'perguntas disponíveis',
    startQuiz: 'Iniciar Quiz',
  },
  questionBankScreen: {
    title: 'Banco de Perguntas',
    manual: 'Manual',
    aiMode: 'Modo IA',
    addNew: 'Adicionar Novo',
    options: 'Opções',
    import: 'Importar',
    export: 'Exportar',
    markdownSupport:
      '💡 As explicações agora suportam formatação Markdown para texto rico, links e listas',
    searchPlaceholder: 'Pesquisar perguntas...',
    selectAll: 'Selecionar Tudo',
    delete: 'Excluir',
    edit: 'Editar',
    noQuestions: 'Nenhuma Pergunta Encontrada',
    noResults: 'Nenhum resultado para "{{searchTerm}}".',
    emptyBank: 'Seu banco de perguntas está vazio.',
    addFirstQuestion: 'Adicione Sua Primeira Pergunta',
    confirmDelete: {
      title: 'Confirmar Exclusão',
      message:
        'Tem certeza de que deseja excluir esta pergunta? Esta ação não pode ser desfeita.',
    },
    importModal: {
      importFailed:
        'Falha na importação. Por favor, corrija os seguintes problemas:',
      invalidJson: 'Formato JSON inválido. Verifique se há erros de sintaxe.',
    },
  },
  categories: {
    youtube_growth: {
      description: 'Estratégias para crescer seu canal do YouTube',
    },
    youtube_monetization: {
      description: 'Ganhar dinheiro com seu conteúdo do YouTube',
    },
    youtube_content: {
      description: 'Dicas para criar vídeos envolventes',
    },
    youtube_analytics: {
      description: 'Entendendo o desempenho do seu canal',
    },
  },
  difficultyDescriptions: {
    easy: 'Conceitos básicos e conhecimento fundamental',
    medium: 'Conceitos intermediários e compreensão detalhada',
    hard: 'Conceitos avançados e conhecimento aprofundado',
  },
  categoryEmojiMapping: {
    title: 'Mapeamento de Emojis de Categoria',
    searchPlaceholder: 'Pesquisar categorias...',
    noCategoriesFound: 'Nenhuma categoria encontrada',
  },
  liveCallComponent: {
    title: 'Chamada de Voz ao Vivo',
    context: 'Contexto:',
    contextDescription:
      'Usando seu progresso no quiz e seus erros para ajuda personalizada',
  },
  importQuestionsModal: {
    title: 'Importar Perguntas',
    close: 'Fechar',
    importFormat: 'Formato de Importação',
    json: 'JSON',
    csv: 'CSV',
    dropFile: 'Solte seu arquivo {format} aqui, ou clique para selecionar',
    or: 'OU',
    pasteRaw: 'Colar Texto Bruto',
    formatInfo: 'Seu arquivo {format} deve seguir esta estrutura:',
    cancel: 'Cancelar',
    import: 'Importar',
  },
  aiGenerationTab: {
    title: 'Geração por IA',
    apiKey: {
      label: 'Chave da API do Gemini',
      placeholder: 'Digite sua chave da API do Gemini',
      set: 'A chave da API está definida',
      change: 'Alterar Chave',
      save: 'Salvar',
      info: 'Sua chave é armazenada apenas no seu navegador. Obtenha uma chave gratuita em',
    },
    prompt: {
      label: 'Prompt',
      placeholder:
        'Ex: Crie 10 perguntas de múltipla escolha sobre o Império Romano.',
      placeholderWithContext:
        'Ex: Crie 10 perguntas de múltipla escolha com base no conteúdo {{context}} sobre história antiga.',
      contextInfo:
        'A IA analisará seu conteúdo {{context}} e gerará perguntas com base tanto na mídia quanto no seu prompt.',
    },
    mediaContext: {
      title: 'Contexto para Geração de Perguntas',
    },
    buttons: {
      generate: 'Gerar Perguntas',
      generating: 'Gerando...',
      assignEmojis: 'Atribuir Emojis a Novas Categorias',
      enterEmoji: 'Digite um emoji para esta categoria',
      back: 'Voltar',
      saveAndAdd: 'Salvar Emojis e Adicionar Perguntas',
      preview: 'Perguntas Geradas (Pré-visualização)',
      discard: 'Descartar',
      nextAssign: 'Próximo: Atribuir Emojis',
      approveAndAdd: 'Aprovar e Adicionar',
    },
    errors: {
      apiKeyMissing:
        'Por favor, digite sua chave da API do Gemini. Você pode obter uma chave gratuita em ai.dev.',
      promptMissing: 'Por favor, digite um prompt para gerar perguntas.',
      mediaContextMissing:
        'Por favor, conclua a seleção do contexto de mídia ou escolha "Sem Contexto".',
      generationFailed:
        'Falha ao gerar perguntas. Por favor, verifique sua chave da API, prompt e contexto de mídia.',
    },
  },
  sagaLearnScreen: {
    title: 'SagaLearn',
    adventureAwaits: 'A Aventura Aguarda',
    adventureAwaitsDesc: 'Prepare o cenário para a sua história épica.',
    chooseWorld: 'Escolha Seu Mundo',
    selectHero: 'Selecione um Herói',
    customHero: 'Herói Personalizado',
    customHeroDesc: 'Defina seu próprio protagonista do zero.',
    customHeroPlaceholder: 'Ex: Um ladrão astuto com um coração de ouro',
    selectKnowledgePack: 'Selecione um Pacote de Conhecimento',
    optionalLearningQuest: 'Opcional: Adicione uma Missão de Aprendizado',
    justExploring: 'Apenas Explorando',
    justExploringDesc: 'Uma aventura narrativa pura.',
    beginAdventure: 'Começar Aventura',
    craftingWorld: 'Criando seu mundo...',
    error: {
      apiKey:
        'Por favor, defina sua chave da API do Gemini nas Configurações primeiro.',
      adventure:
        'Falha ao iniciar a aventura. Por favor, verifique sua chave da API e tente novamente.',
      load: 'Sua aventura salva parece estar corrompida. Precisamos começar uma nova.',
    },
    continuePrompt: {
      title: 'Continuar Sua Aventura?',
      description:
        'Uma jornada inacabada no modo de Exploração Livre aguarda você.',
      continue: 'Continuar',
      startOver: 'Começar uma Nova Aventura',
      loading: 'Carregando sua aventura...',
    },
    gameModeSelector: {
      title: 'Escolha Sua Aventura',
      description:
        'Selecione um modo de jogo para começar sua jornada de aprendizado.',
      quizAdventure: 'Aventura de Quiz',
      quizAdventureDesc:
        'Uma missão estruturada e guiada por histórias onde o conhecimento desbloqueia o progresso.',
      freeExploration: 'Exploração Livre',
      freeExplorationDesc:
        'Um mundo aberto onde você pode aprender e descobrir no seu próprio ritmo.',
      quizAdventureDetails:
        'Uma missão estruturada e guiada por histórias onde o conhecimento desbloqueia o progresso.',
      freeExplorationDetails:
        'Um mundo aberto onde você pode aprender e descobrir no seu próprio ritmo.',
    },
    adventureConfigurator: {
      loading: 'Criando seu mundo...',
      error:
        'Falha ao iniciar a aventura. Por favor, verifique sua chave da API e tente novamente.',
      adventureAwaits: 'A Aventura Aguarda',
      adventureAwaitsDesc: 'Prepare o cenário para a sua história épica.',
      chooseWorld: 'Escolha Seu Mundo',
      selectHero: 'Selecione um Herói',
      customHero: 'Herói Personalizado',
      customHeroDesc: 'Defina seu próprio protagonista do zero.',
      customHeroPlaceholder: 'Ex: Um ladrão astuto com um coração de ouro',
      selectKnowledgePack: 'Selecione um Pacote de Conhecimento',
      optionalLearningQuest: 'Opcional: Adicione uma Missão de Aprendizado',
      justExploring: 'Apenas Explorando',
      justExploringDesc: 'Uma aventura narrativa pura.',
      beginAdventure: 'Iniciar Aventura',
      selectOption: 'Selecione uma opção',
    },
    customDropdown: {
      placeholder: 'Selecione uma opção',
    },
    quizAdventureUI: {
      question: 'Pergunta',
      choices: 'Escolhas',
      submit: 'Enviar',
      next: 'Próximo',
      finish: 'Finalizar Quiz',
      loading: 'Carregando a próxima pergunta...',
      explanation: 'Explicação',
      objective: 'Objetivo',
      survive: 'Sobreviver',
      turnsRemaining: 'Turnos restantes: {{count}}',
      storyUnfolds: 'A história se desenrola...',
      victory: 'Vitória!',
      gameOver: 'Fim de jogo',
      playAgain: 'Jogar novamente',
      correct: 'Correto!',
      incorrect: 'Incorreto!',
      generatingScene: 'Gerando cena...',
      openDashboard: 'Abrir Painel',
    },
    freeExplorationUI: {
      whatDoYouSay: 'O que você diz para {{dialoguePartner}}?',
      whatDoYouDo: 'O que você faz agora?',
      suggestions: 'Sugestões',
      go: 'Ir',
    },
  },
  aiGeneratorScreen: {
    title: 'AI App Studio',
    subtitle: 'Crie Aplicativos Interativos com IA',
    description:
      'Gere jogos, lições, simulações e ferramentas usando IA avançada. Simplesmente descreva o que deseja criar e veja-o ganhar vida!',
  },
  aiGenerator: {
    tabs: {
      generator: 'Gerador',
      gallery: 'Meus Aplicativos',
    },
    apiKey: {
      required: 'Chave de API Necessária',
      instructions:
        'Por favor, defina sua chave da API do Gemini nas Configurações para usar o AI App Studio.',
    },
    settings: {
      title: 'Configurações Avançadas',
      show: 'Mostrar Avançado',
      hide: 'Ocultar Avançado',
    },
    modelSelector: {
      title: 'Seleção de Modelo de IA',
      tooltip:
        'Escolha o modelo de IA que melhor se adapta às suas necessidades. Modelos diferentes têm capacidades e características de desempenho diferentes.',
      recommendation: 'Recomendações de Modelo:',
    },
    starterPrompts: {
      title: 'Ideias Iniciais',
    },
    context: {
      title: 'Use Seus Dados do Quiz',
      description:
        'Aprimore seus aplicativos gerados incluindo suas categorias de quiz e progresso de aprendizagem como contexto.',
      includeCategories: 'Incluir Categorias do Quiz',
      includeCategoriesDesc:
        'Use suas categorias de quiz como tópicos para o aplicativo gerado',
      includeMistakes: 'Incluir Meus Erros',
      includeMistakesDesc:
        'Concentre-se em áreas onde você precisa de mais prática',
      selectCategories: 'Selecione categorias específicas:',
      selectedCount: '{{count}} categorias selecionadas',
      summary: 'Resumo do Contexto:',
      summaryCategories: 'Usando categorias: {{categories}}',
      summaryAllCategories: 'Usando todas as categorias disponíveis',
      summaryMistakes: 'Focando em suas áreas de erro',
    },
    prompt: {
      label: 'Descreva Seu Aplicativo',
      placeholder:
        'ex: Crie um jogo de memória com animais, ou construa uma lição interativa sobre fotossíntese com animações e um quiz...',
      hint: 'Seja específico sobre o que você quer - quanto mais detalhes você fornecer, melhor será seu aplicativo!',
    },
    buttons: {
      generate: 'Gerar Aplicativo',
      generating: 'Criando Seu Aplicativo...',
      save: 'Salvar Aplicativo',
      createNew: 'Criar Novo Aplicativo',
    },
    preview: {
      title: 'Pré-visualização do Aplicativo',
      loading: 'Carregando seu aplicativo...',
      refresh: 'Atualizar',
      fullscreen: 'Tela Cheia',
      exitFullscreen: 'Sair da Tela Cheia',
      close: 'Fechar',
      info: 'Seu aplicativo está sendo executado em um ambiente sandbox seguro',
    },
    saveModal: {
      title: 'Salvar Seu Aplicativo',
      nameLabel: 'Nome do Aplicativo',
      namePlaceholder: 'Digite um nome para seu aplicativo',
      descriptionLabel: 'Descrição (Opcional)',
      descriptionPlaceholder: 'Descreva o que seu aplicativo faz...',
      characters: 'caracteres',
      infoTitle: 'Nota:',
      infoText:
        'Seu aplicativo será salvo localmente em seu navegador e poderá ser acessado a qualquer momento na galeria.',
      cancel: 'Cancelar',
      save: 'Salvar Aplicativo',
      saving: 'Salvando...',
    },
    gallery: {
      title: 'Meus Aplicativos Gerados',
      empty: {
        title: 'Nenhum Aplicativo Ainda',
        description:
          'Crie seu primeiro aplicativo gerado por IA para vê-lo aqui!',
      },
      preview: 'Pré-visualizar',
      deleteConfirm: {
        title: 'Excluir Aplicativo',
        message:
          'Tem certeza de que deseja excluir este aplicativo? Esta ação não pode ser desfeita.',
        cancel: 'Cancelar',
        delete: 'Excluir',
      },
    },
    errors: {
      apiKeyMissing:
        'Por favor, defina sua chave da API do Gemini nas Configurações primeiro.',
      promptMissing:
        'Por favor, descreva que tipo de aplicativo você deseja criar.',
      generationFailed:
        'Falha ao gerar seu aplicativo. Por favor, verifique sua chave de API e tente novamente.',
    },
  },
};
