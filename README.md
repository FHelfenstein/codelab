This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.



--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Comandos para criar o projeto com NextJS - versão 15

#1 - Criar projeto
npx create-next-app@latest aqui pega a versão atualizada ou posso definir a versão desejada npx create-next-app@15.2.3

#2 - Instalando o shadcn versão 2.5.0 , versão deste cusro
npx shadcn@2.5.0 init 

#3 - Instalando o componente Button do shadcn
 npx shadcn@latest add button

#4 - Trabalhando com o pacote svgr no next para que posssamos utilizar o componente de logo sem que precisar utilizar a tag <img> , neste caso devemos instalar este pacote
npm add -D @svgr/webpack

depois de instalado o pacote devemos configurar a sua utilização no arquivo next.config.ts

e por final criamos o arquivo svgr.config.js , para que o svg seja responsivo e não fique com o tamanho original dentro deste arquivo configurar
   module.exports = {
        dimensions: false
   }
