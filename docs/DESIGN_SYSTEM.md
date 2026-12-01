# Design system
## Princípios e identidade
Marca PNG oficial copiada sem redesenho ou alteração, proporção preservada por object-fit:contain, sempre sobre fundo claro. Referência de painel convertida em uma interface sóbria, sem moldura de notebook ou ilustrações 3D.
Tokens CSS: navy #08265B, cyan #00A9E8, text #172B4D, bg #F5F7FA, muted #52647C (mais escuro que a sugestão para leitura), border #E2E8F0. Azul de ação #0966C5; verde #16734C; âmbar #925800; vermelho #B42318. Estados sempre acompanhados de texto. Ciano é decorativo, não texto pequeno sobre branco.

Tipografia: stacks Manrope/Segoe UI para títulos e Inter/Segoe UI para corpo; arquivos Manrope e Inter não fornecidos, logo a fonte local de sistema é utilizada. Nenhuma chamada a Google Fonts. Escala de espaço predominantemente 4/8 px. Raio: botões 8, cartões 12–16. Sombras suaves reservadas a destaque e modal.

## Componentes e uso
| Componente | Implementação e regra |
|---|---|
| Marca | logo(), sempre superfície clara e alt institucional |
| Ícones | SVG inline lineares, decorativos aria-hidden, acompanhados de texto |
| Botões | primary para ação central; secondary para inspeção; disabled para futuro |
| Input / select | CSS reutilizável; seletor de turma nativo rotulado; sem formulário pessoal |
| Tooltip | botão focável com nome acessível; explicação no hover e foco |
| Modal | dialog nativo, showModal, Escape, botão fechar, restauração de foco |
| Card/panel | borda leve, hierarquia de título e contexto |
| Badge | neutral, blue e green; sempre significado escrito |
| Alertas | atenção, informação e sucesso com texto e ícone; erro CSS reservado |
| Tabela/gráfico | barras comparáveis, descrição textual e tabela expansível |
| Skeleton | classe .skeleton disponível; não usada para simular espera inexistente |
| Vazio/erro | empty() e rota desconhecida com retorno; .alert-error para integração futura |
| Sucesso | toast role=status e badge de intenção registrada |
| Navegação | sidebar agrupada, header com turma, menu mobile e link de pular conteúdo |

## Decisões de experiência
Ação central do painel: explorar trilhas. Recomendação concentra motivo, habilidade, duração e intenção. Informações metodológicas em divulgação progressiva. Catálogo usa linhas compactas para escaneabilidade. Gráfico horizontal reduz esforço de comparar rótulos longos. Menus previstos não são links quebrados.

## Responsividade
Breakpoints: 1150, 800 e 540 px. Mobile: duas colunas compactas de indicadores, demais blocos verticais, navegação recolhida, ações principais largas, linhas de trilhas reorganizadas. CSS respeita prefers-reduced-motion. Modo leve futuro poderá remover decoração; não se alega economia de dados sem medição.

## Limitações
Sem catálogo visual interativo de todos os estados. Inputs, skeleton e erro são fundação CSS; validar novamente quando integrados a fluxos reais. Tipografia pequena de metadados e contraste precisam de auditoria manual e com tecnologias assistivas.

## Revisão V1.1
Sidebar azul institucional com logo branca autorizada pelo usuário, sem placa branca. Atalhos azul/roxo/verde organizam tarefas; não representam resultados pedagógicos. A recomendação antecede indicadores. Textos principais de interface ampliados para 14–16 px, controles principais com pelo menos 44 px e foco visível. Dados e KRs inalterados.
