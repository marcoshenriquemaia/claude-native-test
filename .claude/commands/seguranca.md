# /seguranca — Auditoria de Segurança

Faça uma varredura de segurança no projeto atual seguindo este checklist:

## 1. Credenciais e Segredos
- [ ] Existe alguma chave de API, senha ou token escrito diretamente no código (fora de `.env`)?
- [ ] O arquivo `.env` está listado no `.gitignore`?
- [ ] As variáveis de ambiente necessárias estão documentadas (ex: `.env.example`)?

## 2. Vulnerabilidades no Código
- [ ] Há concatenação direta de variáveis em queries SQL? (risco de SQL Injection)
- [ ] Há uso de `eval()` ou `exec()` com dados externos?
- [ ] Há uso de `innerHTML` sem sanitização no frontend? (risco de XSS)
- [ ] As entradas do usuário são validadas antes de serem usadas?

## 3. Configurações Inseguras
- [ ] O modo debug está ativo em produção?
- [ ] Há logs que expõem informações sensíveis?
- [ ] As dependências estão atualizadas? (verifique com `npm audit` ou equivalente)

## Formato de Resposta

Para cada item, indique:
- ✅ OK
- ❌ Problema encontrado — descreva onde está e como corrigir
- ⚠️ Não verificável sem mais contexto — indique o que o usuário deve checar manualmente

Ao final, dê um resumo com a severidade geral: 🟢 Seguro / 🟡 Atenção / 🔴 Crítico.
