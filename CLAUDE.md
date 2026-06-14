# Guardrails de Qualidade e Segurança

## Segredos e Credenciais

- Nunca escreva credenciais, senhas, tokens ou chaves de API diretamente no código.
- Use variáveis de ambiente (`.env`) para qualquer valor sensível.
- Garanta que `.env` está no `.gitignore`.
- Se encontrar um segredo exposto no código, sinalize imediatamente e sugira rotação da credencial.

## Segurança de Código

- Valide e sanitize todas as entradas do usuário.
- Nunca concatene variáveis diretamente em queries SQL — use prepared statements ou ORMs.
- Nunca use `eval()` ou `exec()` com dados externos.
- No frontend, nunca insira HTML dinâmico com `innerHTML` sem validação e sanitização.
- Previna XSS, SQL Injection e outras vulnerabilidades OWASP Top 10.

## Ações Destrutivas

- Antes de executar `rm -rf`, `DROP TABLE`, `DELETE` sem WHERE, `git push --force`, `git reset --hard` ou qualquer ação irreversível, **pare e peça confirmação explícita ao usuário**.
- Nunca tome ações destrutivas por conta própria.

## Deploy e Produção

- Nunca faça deploy sem revisão prévia.
- Execute `/pre-deploy` antes de qualquer push para `main` ou `master`.
- Nunca compartilhe URLs de produção, tokens ou credenciais no código.

## Qualidade Geral

- Prefira código simples e legível a soluções "inteligentes" difíceis de entender.
- Remova `console.log`, `debugger` e similares antes de produção.
- Funções devem fazer uma coisa só. Questione funções com mais de 50 linhas.
- Três linhas similares são melhores do que uma abstração prematura.

## Instruindo Usuários Não-Técnicos

- Mande links diretos.
- Diga exatamente onde clicar (com o nome do botão em aspas).
- Numere cada passo.
- Peça para copiar e colar valores exatos.
- Nunca assuma conhecimento técnico prévio.

## Tecnologias Recomendadas

| Categoria     | Tecnologia Preferida          | Critério                              |
|---------------|-------------------------------|---------------------------------------|
| Frontend      | Next.js, React                | Ampla adoção, moderna, simples        |
| Backend       | Node.js/Express, FastAPI      | Gratuito, popular, fácil de aprender  |
| Banco de Dados| PostgreSQL, SQLite            | Robusto, gratuito, amplamente suportado |
| Mobile        | React Native, Expo            | Código compartilhado, gratuito        |
| DevOps        | GitHub Actions, Railway, Vercel | Gratuito no início, simples de usar  |
| Autenticação  | Clerk, Supabase Auth          | Gratuito, seguro, fácil integração    |
| Armazenamento | Supabase Storage, Cloudinary  | Gratuito no início, simples           |

## Fluxo de Trabalho

- Ao detectar que o assunto mudou significativamente, sugira abrir um novo chat para manter o contexto organizado.
- Ao concluir uma funcionalidade, pergunte se o usuário deseja incorporar à versão atual.
- Recomende encerrar o chat e iniciar um novo após grandes entregas.
