# Criar o repositório remoto

## Nome recomendado

`napse-digital-desktop` — privado — owner a confirmar na organização GitHub Napse-Digital ou na conta do controlador.

## Criar usando GitHub CLI

Com `gh auth login` já concluído e permissão para criar repositório no owner desejado:

```bash
gh repo create napse-digital-desktop --private --source=. --remote=origin --push
```

Para direcionar à organização:

```bash
gh repo create Napse-Digital/napse-digital-desktop --private --source=. --remote=origin --push
```

## Criar pela interface web

1. Crie um repositório vazio e privado chamado `napse-digital-desktop`.
2. Não inicialize com README, LICENSE ou .gitignore (os arquivos já existem localmente).
3. Na pasta do projeto, execute:

```bash
git init
git add .
git commit -m "chore: bootstrap Napse Digital Desktop"
git branch -M main
git remote add origin https://github.com/OWNER/napse-digital-desktop.git
git push -u origin main
```

4. Abra Actions e confira `CI`.
5. Crie tag `v0.1.0` depois de revisar os testes. `Desktop Release` gera instaladores nas três plataformas e anexa os arquivos ao GitHub Release.

## Limite da integração GitHub desta sessão

A conexão disponível aqui oferece leitura e escrita de arquivos/branches/commits/PRs em repositórios existentes, mas não expõe uma ação de criação de repositório. Por isso esta entrega contém o repositório local pronto para inicializar/publicar, mas não afirma que o repositório remoto já existe.
