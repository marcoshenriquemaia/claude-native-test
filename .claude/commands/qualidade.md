# /qualidade — Revisão de Qualidade de Código

Revise as modificações recentes no projeto avaliando os quatro pilares abaixo.

## 1. Legibilidade
- O código é fácil de entender na primeira leitura?
- Os nomes de variáveis, funções e classes são claros e descritivos?
- Há lógica desnecessariamente complexa que poderia ser simplificada?

## 2. Estrutura
- Cada função faz uma única coisa?
- Há código duplicado que poderia ser extraído?
- Algum arquivo ultrapassa 200–300 linhas? (sinal de que precisa ser dividido)

## 3. Manutenibilidade
- Futuras alterações serão fáceis de fazer sem quebrar outras partes?
- Há valores hardcoded que deveriam ser constantes ou variáveis de ambiente?
- Os erros estão sendo tratados adequadamente?

## 4. Boas Práticas
- Há `console.log`, `debugger` ou TODOs esquecidos?
- O código segue os padrões já estabelecidos no projeto?

## Formato de Resposta

Organize os achados em três categorias:

- 🔴 **Crítico** — problemas que devem ser corrigidos antes de continuar
- 🟡 **Recomendado** — melhorias que aumentam a sustentabilidade do código
- 🟢 **Opcional** — otimizações menores que podem ser feitas quando houver tempo

Para cada item, inclua: localização no código, explicação acessível do problema e um exemplo de como melhorar.
