# Equalis Prototype — V1.1

Etapa 01 da Equalis Educação Digital. Projeto independente em `equalis/`; o projeto N1 na raiz foi preservado.

## Executar
Requer Node.js 20.11 ou superior. Não há dependências a instalar.

```powershell
git clone https://github.com/gabiaguiarl/Equalis.git
cd Equalis
npm run dev
```
Abra http://127.0.0.1:4175. Não abra index.html diretamente: os módulos JavaScript requerem HTTP.

## Verificar e gerar
`npm run lint` verifica sintaxe JavaScript (não é ESLint). `npm test` verifica invariantes dos cenários e isolamento das intenções. `npm run build` gera `dist/`, pronto para hospedagem estática. Typecheck não se aplica: implementação em JavaScript sem compilador TypeScript.

## Rotas
- `#/`: landing institucional.
- `#/perfis`: seleção demonstrativa.
- `#/professor`: painel docente.
- `#/trilhas`: catálogo e detalhes das três trilhas demonstrativas.
- `#/recomendacao`: painel com recomendação aberta.
- `#/ajuda`: orientações e informações de privacidade/acessibilidade.

## Arquitetura
`app.js`: composição de telas, roteamento por hash e estado em memória. `data.js`: cenários fixos e cálculos. `components.js`: marca original, ícones SVG lineares, badges, tooltip e estado vazio. `styles.css`: tokens, componentes e layouts responsivos. `scripts/`: servidor local, build e testes. `docs/`: fundamentos e evidências planejadas.

Não há backend, login, armazenamento persistente, IA, analytics ou chamadas a serviços externos. Recarregar apaga intenções. Estudante, gestor, turmas completas, atividades, relatórios e configurações estão previstos, não implementados.

Consulte `docs/QA_REPORT.md` para as verificações e limitações. `docs/VALIDATION_PLAN.md` reserva os resultados para testes reais, ainda não executados.

## Publicação
Site: https://gabiaguiarl.github.io/Equalis/
GitHub Pages configurado para main, pasta raiz. Arquivos estáticos e .nojekyll publicados sem dependências externas. No workspace original, a fonte continua em equalis/.

