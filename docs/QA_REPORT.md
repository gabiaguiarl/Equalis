# Verificações técnicas — 01/12/2026
## Build
`npm run build`: aprovado. Copia os módulos, CSS, HTML e marca para dist/. Projeto estático, sem compilação de framework.

## Lint / sintaxe
`npm run lint`: aprovado. Executa node --check em app.js, data.js e components.js. Trata-se de checagem de sintaxe, não de lint semântico completo.

## Typecheck
Não aplicável: JavaScript sem TypeScript. A arquitetura existente foi mantida; não afirmar que tsc foi executado.

## Testes automatizados
3/3 aprovados com node:test: cálculo de conclusão; coerência entre atenção/recomendação/catálogo e denominadores; isolamento e idempotência de chaves de intenção.

## Navegação e interações no navegador
Verificados via navegador integrado:
- Landing → seleção → docente; perfis futuros desabilitados.
- Abrir recomendação e conferir motivo/tempo/habilidade.
- Registrar intenção; confirmação e badge atualizados.
- Trocar para B: 25 estudantes, 60% conclusão, 2 trilhas, dificuldade em problemas; intenção de A não aparece em B.
- Reabrir trilha registrada: botão de registro desabilitado.
- Recarregar: estado em memória reiniciado.
- Catálogo e modal em largura mobile.
- Menu mobile e retorno à seleção de perfil.
- Escape fecha modal e devolve foco ao botão “Ver recomendação”.
- Expansão da tabela, valores iguais às barras.
- Tooltip visível ao focar/clicar seu botão.
- Logs de console consultados após navegação: nenhuma entrada de erro capturada.

## Responsividade
Landing, seleção de perfil e painel foram medidos nas cinco larguras solicitadas. Nenhum scrollWidth maior que innerWidth.

| Viewport | Painel: largura conteúdo | Landing: largura conteúdo | Perfis: largura conteúdo |
|---|---|---|---|
| 360 | 345 | 345 | 345 |
| 390 | 375 | 375 | 375 |
| 768 | 753 | 753 | 753 |
| 1024 | 1009 | 1009 | 1024 |
| 1440 | 1425 | 1425 | 1440 |
A diferença de 15 px corresponde à barra de rolagem vertical. Capturas do painel foram inspecionadas nas cinco larguras; landing inspecionada em desktop e 360; catálogo e modal inspecionados em 360. Não equivale a teste em dispositivos físicos.

## Ajustes decorrentes da inspeção
Corrigido fechamento de elemento no menu lateral que fazia itens se agruparem e causava rolagem interna. Foco de entrada passou a preservar posição do cabeçalho. Navegação recolhida fica invisível também para teclado. Link de salto não altera a rota da aplicação.

## Limitações
Auditoria completa WCAG 2.2 AA, contraste automatizado, leitores de tela, zoom 200/400%, dispositivos físicos, navegadores adicionais e pesquisa com usuários ainda pendentes. Não há teste de impacto ou validação pedagógica real. Skeleton, input genérico e erro são estilos de fundação sem fluxo assíncrono nesta versão.

A primeira tentativa de prévia falhou por restrição de socket do ambiente; reiniciar o servidor com permissão de execução adequada resolveu. A verificação de UI foi então realizada, não ficou bloqueada.
