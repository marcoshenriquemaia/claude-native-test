# /pre-deploy — Checklist de Pré-Deploy

Execute esta validação antes de qualquer push para `main` ou `master`.

## 1. Segredos e Credenciais
- [ ] Nenhuma chave de API, senha ou token está escrito diretamente no código
- [ ] `.env` está no `.gitignore`
- [ ] As variáveis de ambiente necessárias estão documentadas

## 2. Código
- [ ] Nenhum `console.log`, `debugger` ou artefato de desenvolvimento no código
- [ ] Nenhum código comentado desnecessário
- [ ] A funcionalidade foi testada localmente

## 3. Git
- [ ] A branch está atualizada com a branch principal
- [ ] Nenhum arquivo sensível está staged para commit
- [ ] As mensagens de commit são descritivas

## 4. Banco de Dados (se aplicável)
- [ ] Migrações foram testadas
- [ ] Queries destrutivas (`DELETE`, `DROP`) foram revisadas com cuidado

## Resultado

Após verificar cada item:
- Liste os itens com ❌ e explique o que precisa ser corrigido antes do deploy
- Marque com ⚠️ os itens que não puderam ser verificados automaticamente, com instrução para o usuário checar manualmente
- Se todos estiverem ✅, confirme que o projeto está pronto para deploy

**O deploy é bloqueado enquanto existirem itens ❌.**
