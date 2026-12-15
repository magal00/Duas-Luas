# Contrato de produção — Revista Capítulo III, 26 artes / 20 páginas por percurso
**Versão 0.1 | 04/12/2026 | proposta operacional, não altera roteiro nem aprova arte**

## Objetivo definitivo
Um único comando editorial — **“gerar as imagens”** — inicia a esteira **sequencial e supervisionada**, produzindo **uma imagem grande por chamada de geração**, com **arte de revista** (não apenas conceito), diálogo literal da página, identificação inequívoca da variante, ciclos PDCA de conferência, preservação dos arquivos originais e publicação no GitHub. Não prometer autonomia ininterrupta quando o ambiente de execução não suporta encadeamento, persistência ou ferramenta de imagem.

## Contagem conferida nas versões de outubro e dezembro de 2026 (mesmos 26 IDs)
- 01–05: cinco artes comuns.
- 06A–10A: cinco artes da **rota A — Passagem Fria**.
- 06B–10B: cinco artes da **rota B — Terras de Cinza**.
- 11–13: três artes comuns (reencontro, fera e investida).
- 14A / 14B: duas artes de **ação contra a fera**, bifurcação **independente** da rota geográfica A/B.
- 15–20: seis artes comuns.
**Total de produção: 26 imagens distintas. Cada leitura individual: 20 páginas.**
Quatro percursos: Passagem Fria + resistir; Passagem Fria + desviar; Terras de Cinza + resistir; Terras de Cinza + desviar. A passagem 10A ou 10B leva a **11**, e 14A ou 14B leva a **15**. Nunca inferir que 11B ou 12B são páginas canônicas, sem aprovação específica.

## Matriz de páginas e ações
| Grupo | IDs de arte | Escolha | Saída |
|---|---|---|---|
| Abertura | 01 02 03 04 05 | 05 propõe A ou B | 06A ou 06B |
| Passagem Fria | 06A 07A 08A 09A 10A | Percurso A | 11 |
| Terras de Cinza | 06B 07B 08B 09B 10B | Percurso B | 11 |
| Convergência | 11 12 13 | 13 propõe ação A/B para a fera | 14A ou 14B |
| Fera: resistir | 14A | Ação A | 15 |
| Fera: desviar | 14B | Ação B | 15 |
| Conclusão | 15 16 17 18 19 20 | Comum | Final da revista |

**Fonte única vigente das falas:** `docs/capitulo_III/roteiro_editorial_aprovado_2026-12-04.md`. A versão `.agents/skills/duas-luas-ilustracao/references/dialogos_aprovados.md` é histórica. **Demais fontes:** `references/direcao_visual.md`; Bíblia e guia em `docs/`. Jamais reconstruir diálogo a partir de resumo.

## Protocolo de produção (PDCA dentro de cada página)
**P (pré-voo):** extrair página pelo ID exato, contar todas as falas e efeitos, validar ordem, título, variante, cenário, identidade visual; criar prompt de arte anotado com versão e restrições. Não começar uma nova página antes que o ID atual esteja resolvido.

**D (produção):** uma imagem **por geração**. Dimensionar para uma página vertical de alta resolução; registrar dimensões reais do PNG. Salvar o arquivo da arte original e, se for necessário corrigir balões, compor textos editáveis fora do render inicial. Não omitir falas por falta de espaço: ajustar leiaute/painéis.

**C (auditoria):** etapas de bloqueio obrigatório:
1. ID/rota/ação conferidos em **três lugares**: roteiro, manifesto e arte final.
2. Todas as falas e efeitos em ordem correta, sem troca de personagem, erros de grafia, cortes ou adições. Comparar texto editorial digital fonte-a-fonte; inspeção visual ainda exigida.
3. Uma única página no arquivo, tamanho grande, arquivo íntegro, legibilidade no tamanho de leitura.
4. Identidade visual correta, armas sem magia, cavalos e cenários consistentes.
5. Continuidade: fera apenas a partir da 12, fragmento a partir da 17, estrutura monumental a partir da 19; não revelar nave no III.
6. Aprovação **explícita** do autor para a versão e arquivo exatos, antes de publicar em `aprovadas`.
7. Pós-upload: conferir arquivo novamente no GitHub, registrar caminho/ID/versão/hash quando disponível.

**A (ação corretiva):** qualquer erro cria uma não conformidade (ID, defeito, versão, ação, reteste). Fazer uma nova versão da **mesma** página, não pular, não alterar uma imagem aprovada sem autorização. O PDCA também alimenta revisão da skill, com aprovação do autor para mudanças no fluxo.

## Controle de estados
`PENDENTE → PLANEJADA → GERADA → CONFERINDO → (CORRIGIR → GERADA ... | AGUARDANDO_APROVACAO) → APROVADA → PUBLICADA`.
Bloquear a transição para PUBLICADA se faltar aprovação ou arquivo real. O estado GERADA não autoriza publicação definitiva.

## Uma execução segura
Para a fila de 19 pendências, a decisão do autor de 05/12/2026 em `docs/TRANSFERENCIA_WORK_DUAS_LUAS.md` prevalece quanto a custo e aprovações intermediárias: não pedir aprovação de rotina; registrar validação técnica separadamente da aprovação humana final. Não reativar API paga.
O comando “gerar as imagens” deve: verificar disponibilidade da ferramenta de imagem, roteiro, referências, diretórios e permissões GitHub; produzir manifesto de 26 IDs; **pular as imagens já aprovadas** 01–05 e 10A; trabalhar na próxima pendência em ordem; persistir cada sucesso e incidente para retomada sem duplicação; parar e reportar bloqueios. Se houver capacidade de orquestrar chamadas sucessivas na sessão, continuar **uma por vez** apenas após o check; quando a execução precisar de nova interação, preservar estado e informar o ponto exato.

## Entregáveis
1. **26 PNGs por ID**, incluindo ambas as alternativas de rota e do combate; preservação de originais e revisões.
2. **Catálogo visual mestre** com miniatura, status, diálogo conferido, ID, versão, link e aprovação de cada variante.
3. **Quatro PDFs de percurso**, cada um com 20 páginas, sem combinar alternativas no mesmo percurso, após todos os arquivos exigidos estarem aprovados.
4. **Arquivo histórico** com roteiro, direção, prompts, controles de qualidade, logs de defeitos e hashes.
5. **Relatório de fechamento PDCA**, com indicadores de falhas e alterações propostas.

## Ponto de partida verificado
No repositório, **01–05 e 10A estão na pasta de aprovadas**; faltam auditar as demais variantes, inclusive prévias já produzidas em chats antigos. Não renomear ou reaprovar automaticamente. Não afirmar que o motor de geração já está conectado. A meta “sem falhas” será implementada como **não publicar páginas com falhas detectadas**, não como garantia impossível de geração perfeita.

## Critérios de aceite do projeto
- 26 de 26 IDs com arte própria validada e aprovação registrada.
- Nenhum ID equivocado, nenhuma troca de variante, nenhuma fala divergente do roteiro.
- Cada percurso completo preserva 20 páginas e as duas bifurcações funcionam.
- Todos os arquivos originais abrem, estão no GitHub e constam no manifesto.
- PDFs verificados, links de download individuais e catálogo visual conferido.
