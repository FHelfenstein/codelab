```sh
# Fazer o clone do projeto quando desejar para um novo projeto
git clone git@github.com:FHelfenstein/NESTJS-FOR-NEXTJS.git
# Apos clonar o projeto apagar a pasta .git do projeto clonado

# Se quiser fazer só uma vez, use --global em todos os git config, ex:
# git config --global user.name "Seu nome"
#
git init
git config user.name "Seu nome"
git config user.email "seu@email.com"
git config core.autocrlf input
git config core.eol lf
git branch -m main
git add .
git commit -m "initial"
git remote add origin git@github.com:FHelfenstein/BlogFullStack.git
                      git@github.com:FHelfenstein/codelab.git
git push origin main -u

# Depois é o de sempre
git add .
git commit -m "sua mensagem"
git push
```
