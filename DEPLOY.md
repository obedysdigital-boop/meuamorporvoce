# 🚀 Guia de Deploy na Vercel

## Pré-requisitos

- Conta na Vercel (gratuita): [vercel.com](https://vercel.com)
- Repositório GitHub com o código

## Passo a Passo

### 1. Preparar o Repositório

Certifique-se de que todos os arquivos estão commitados:

```bash
git add .
git commit -m "Site pronto para deploy"
git push origin main
```

### 2. Conectar à Vercel

1. Acesse [vercel.com](https://vercel.com) e faça login
2. Clique em **"Add New..."** → **"Project"**
3. Importe seu repositório GitHub
4. Se for a primeira vez, autorize a Vercel a acessar seus repositórios

### 3. Configurar o Projeto

A Vercel detectará automaticamente que é um projeto Next.js. Verifique:

- **Framework Preset:** Next.js (detectado automaticamente)
- **Root Directory:** `./` (padrão)
- **Build Command:** `npm run build` (padrão)
- **Output Directory:** `.next` (padrão)
- **Install Command:** `npm install` (padrão)

### 4. Variáveis de Ambiente

Este projeto não requer variáveis de ambiente, então você pode pular esta etapa.

### 5. Deploy

1. Clique em **"Deploy"**
2. Aguarde o build completar (2-5 minutos)
3. Seu site estará online! 🎉

### 6. Domínio Personalizado (Opcional)

Após o deploy, você pode:

1. Ir em **Settings** → **Domains**
2. Adicionar seu domínio personalizado
3. Seguir as instruções de DNS

## 📝 Notas Importantes

- ✅ O build foi testado e está funcionando
- ✅ Todas as imagens estão na pasta `public/media/images/`
- ✅ Todas as músicas estão na pasta `public/media/music/`
- ✅ O site está otimizado para produção
- ✅ Responsivo para todos os dispositivos

## 🔄 Atualizações Futuras

Para fazer atualizações:

1. Faça suas alterações no código
2. Commit e push para o GitHub
3. A Vercel fará deploy automático (se configurado)
4. Ou faça um novo deploy manual pelo painel

## 🐛 Solução de Problemas

### Build falha

- Verifique os logs de build na Vercel
- Execute `npm run build` localmente para ver erros
- Verifique se todas as dependências estão no `package.json`

### Imagens não aparecem

- Verifique se os arquivos estão em `public/media/images/`
- Certifique-se de que os caminhos começam com `/media/...`
- Limpe o cache da Vercel se necessário

### Músicas não tocam

- Verifique se os arquivos estão em `public/media/music/`
- Teste os caminhos dos arquivos de áudio
- Verifique o console do navegador para erros

## ✨ Pronto!

Seu site romântico está pronto para emocionar! 💕
