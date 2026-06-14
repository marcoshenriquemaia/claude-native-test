#!/usr/bin/env node

// Guardrail hook: bloqueia comandos destrutivos e exige confirmação explícita.

const chunks = [];
process.stdin.on("data", (chunk) => chunks.push(chunk));
process.stdin.on("end", () => {
  let input = {};
  try {
    input = JSON.parse(Buffer.concat(chunks).toString());
  } catch {
    process.exit(0);
  }

  const command =
    input.tool_input?.command ||
    input.command ||
    JSON.stringify(input);

  const checks = [
    {
      pattern: /rm\s+-rf/i,
      message: "ATENÇÃO: 'rm -rf' detectado — remoção recursiva forçada.",
    },
    {
      pattern: /del\s+\/f\s+\/s/i,
      message: "ATENÇÃO: 'del /f /s' detectado — exclusão forçada no Windows.",
    },
    {
      pattern: /git\s+push\s+.*--force/i,
      message: "ATENÇÃO: 'git push --force' detectado — reescreve histórico remoto.",
    },
    {
      pattern: /git\s+reset\s+.*--hard/i,
      message: "ATENÇÃO: 'git reset --hard' detectado — descarta alterações locais.",
    },
    {
      pattern: /DROP\s+TABLE/i,
      message: "ATENÇÃO: 'DROP TABLE' detectado — destrói tabela do banco de dados.",
    },
    {
      pattern: /DELETE\s+FROM\s+\w+\s*;/i,
      message: "ATENÇÃO: 'DELETE FROM' sem cláusula WHERE detectado — apaga todos os registros.",
    },
    {
      pattern: /TRUNCATE/i,
      message: "ATENÇÃO: 'TRUNCATE' detectado — remove todos os dados da tabela.",
    },
    {
      pattern: /rmdir\s+\/s/i,
      message: "ATENÇÃO: 'rmdir /s' detectado — remove diretório recursivamente.",
    },
  ];

  for (const check of checks) {
    if (check.pattern.test(command)) {
      console.error(check.message);
      console.error("Confirme explicitamente com o usuário antes de prosseguir.");
      process.exit(2);
    }
  }

  process.exit(0);
});
