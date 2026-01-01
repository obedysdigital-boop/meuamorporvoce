# 💕 Nossa História - Site Romântico

Um site elegante e emocionalmente envolvente criado para celebrar uma história de amor única.

## 🎨 Características

- ✨ Interface elegante e minimalista
- 🔐 Acesso protegido por senha
- 🎆 Animação de contagem regressiva com fogos de artifício
- 📸 Galeria de fotos com carrossel suave
- 🎵 Player de música integrado
- 📱 100% responsivo
- ⚡ Otimizado para performance

## 🚀 Como executar localmente

```bash
# Instalar dependências
npm install

# Executar em modo de desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar build de produção
npm start
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver o resultado.

## 🌐 Deploy na Vercel

O site está pronto para deploy na Vercel. Siga estes passos:

1. **Conecte seu repositório GitHub à Vercel:**
   - Acesse [vercel.com](https://vercel.com)
   - Clique em "New Project"
   - Importe seu repositório

2. **Configure o projeto:**
   - Framework Preset: Next.js (detectado automaticamente)
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

3. **Deploy:**
   - Clique em "Deploy"
   - Aguarde o build completar
   - Seu site estará online!

### ⚙️ Configurações Recomendadas na Vercel

- **Node.js Version:** 20.x ou superior
- **Build Command:** `npm run build` (padrão)
- **Output Directory:** `.next` (padrão)

## 📁 Estrutura do Projeto

```
love-story/
├── public/
│   └── media/
│       ├── images/    # Imagens da galeria
│       ├── videos/    # Vídeos (opcional)
│       └── music/     # Músicas do player
├── src/
│   ├── app/
│   │   ├── page.tsx           # Página principal
│   │   ├── layout.tsx         # Layout raiz
│   │   └── globals.css        # Estilos globais
│   └── components/
│       ├── LoginScreen.tsx           # Tela de login
│       ├── CountdownTransition.tsx   # Animação de transição
│       ├── MainContent.tsx           # Conteúdo principal
│       ├── Section.tsx               # Seção da galeria
│       └── MusicPlayer.tsx           # Player de música
└── package.json
```

## 🎯 Tecnologias Utilizadas

- **Next.js 16** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Framer Motion** - Animações
- **Swiper** - Carrossel de imagens
- **Lucide React** - Ícones

## 💝 Créditos

Criado com 💕 para celebrar uma história de amor especial.

---

**Senha de acesso:** `EuTeAmoPraSempre`
