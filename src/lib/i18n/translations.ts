export type Locale = "en" | "pt";

export const LOCALES: { code: Locale; flag: string; label: string; htmlLang: string }[] = [
  { code: "en", flag: "🇺🇸", label: "US", htmlLang: "en" },
  { code: "pt", flag: "🇧🇷", label: "BR", htmlLang: "pt-BR" },
];

export const translations = {
  en: {
    navbar: {
      home: "HOME",
      resources: "Resources",
      aboutUs: "About us",
    },
    shell: {
      title: "React Component Generator",
      preview: "Preview",
      code: "Code",
    },
    chat: {
      emptyTitle: "Start a conversation to generate React components",
      emptySubtitle: "I can help you create buttons, forms, cards, and more",
      reasoning: "Reasoning",
      generating: "Generating...",
      placeholder: "Describe the React component you want to create...",
      source: "Source",
    },
    fileTree: {
      empty: "No files yet",
      emptyHint: "Files will appear here",
    },
    editor: {
      selectFile: "Select a file to edit",
      selectFileHint: "Choose a file from the file tree",
    },
    preview: {
      welcomeTitle: "Welcome to UI Generator",
      welcomeText: "Start building React components with AI assistance",
      welcomeHint: "Ask the AI to create your first component to see it live here",
      noPreviewTitle: "No Preview Available",
      noPreviewHint: "Start by creating a React component using the AI assistant",
      syntaxError: "Syntax Error",
    },
    header: {
      signIn: "Sign In",
      signUp: "Sign Up",
      signOut: "Sign out",
      selectProject: "Select Project",
      searchProjects: "Search projects...",
      noProjectsFound: "No projects found.",
      newDesign: "New Design",
    },
    auth: {
      welcomeBack: "Welcome back",
      createAccount: "Create an account",
      signInDescription: "Sign in to your account to continue",
      signUpDescription: "Sign up to start creating AI-powered React components",
      dontHaveAccount: "Don't have an account?",
      alreadyHaveAccount: "Already have an account?",
      email: "Email",
      password: "Password",
      confirmPassword: "Confirm Password",
      passwordHint: "Must be at least 8 characters long",
      signingIn: "Signing in...",
      creatingAccount: "Creating account...",
      passwordsDoNotMatch: "Passwords do not match",
      failedSignIn: "Failed to sign in",
      failedSignUp: "Failed to sign up",
    },
    previewPage: {
      title: "Navbar preview",
      description:
        "Click a tab to see the active state change. The links route to",
    },
    theme: {
      label: "Theme",
      light: "Light",
      dark: "Dark",
      system: "System",
    },
    locale: {
      label: "Language",
    },
  },
  pt: {
    navbar: {
      home: "INÍCIO",
      resources: "Recursos",
      aboutUs: "Sobre nós",
    },
    shell: {
      title: "Gerador de Componentes React",
      preview: "Visualização",
      code: "Código",
    },
    chat: {
      emptyTitle: "Inicie uma conversa para gerar componentes React",
      emptySubtitle:
        "Posso ajudá-lo a criar botões, formulários, cartões e muito mais",
      reasoning: "Raciocínio",
      generating: "Gerando...",
      placeholder: "Descreva o componente React que você quer criar...",
      source: "Fonte",
    },
    fileTree: {
      empty: "Nenhum arquivo ainda",
      emptyHint: "Os arquivos aparecerão aqui",
    },
    editor: {
      selectFile: "Selecione um arquivo para editar",
      selectFileHint: "Escolha um arquivo na árvore de arquivos",
    },
    preview: {
      welcomeTitle: "Bem-vindo ao Gerador de UI",
      welcomeText: "Comece a criar componentes React com assistência de IA",
      welcomeHint:
        "Peça à IA para criar seu primeiro componente para vê-lo ao vivo aqui",
      noPreviewTitle: "Nenhuma visualização disponível",
      noPreviewHint:
        "Comece criando um componente React usando o assistente de IA",
      syntaxError: "Erro de sintaxe",
    },
    header: {
      signIn: "Entrar",
      signUp: "Cadastrar",
      signOut: "Sair",
      selectProject: "Selecionar projeto",
      searchProjects: "Pesquisar projetos...",
      noProjectsFound: "Nenhum projeto encontrado.",
      newDesign: "Novo design",
    },
    auth: {
      welcomeBack: "Bem-vindo de volta",
      createAccount: "Crie uma conta",
      signInDescription: "Entre na sua conta para continuar",
      signUpDescription:
        "Cadastre-se para começar a criar componentes React com IA",
      dontHaveAccount: "Não tem uma conta?",
      alreadyHaveAccount: "Já tem uma conta?",
      email: "E-mail",
      password: "Senha",
      confirmPassword: "Confirmar senha",
      passwordHint: "Deve ter pelo menos 8 caracteres",
      signingIn: "Entrando...",
      creatingAccount: "Criando conta...",
      passwordsDoNotMatch: "As senhas não coincidem",
      failedSignIn: "Falha ao entrar",
      failedSignUp: "Falha ao cadastrar",
    },
    previewPage: {
      title: "Visualização da barra de navegação",
      description:
        "Clique em uma aba para ver a mudança de estado ativo. Os links direcionam para",
    },
    theme: {
      label: "Tema",
      light: "Claro",
      dark: "Escuro",
      system: "Sistema",
    },
    locale: {
      label: "Idioma",
    },
  },
} as const;

export type TranslationDict = (typeof translations)["en"];
