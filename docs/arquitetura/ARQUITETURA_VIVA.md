# O Mundo das Duas Luas — Arquitetura viva
**Início do registro: 2026-12-04 | Estado: arquitetura de produção em evolução**

## Para que serve
Este arquivo é o **mapa atual de decisões** do projeto, atualizado sempre que uma pequena escolha arquitetural é aprovada. Não é um simples backup periódico nem um substituto da Bíblia canônica. A justificativa e os caminhos descartados ou pendentes ficam no `docs/arquitetura/ARVORE_DE_DECISOES.md`. O histórico do Git preserva cada alteração. Nunca apagar um nó antigo; marcar substituições e ligar ao nó sucessor.

## Princípio de retomada
Qualquer colaborador/assistente (ChatGPT, Codex, Gemini ou outro) começa por este mapa e consulta os nós da árvore. Em seguida, abre **as fontes originais** no repositório e verifica a realidade dos arquivos. Nada que estiver apenas em uma conversa será considerado persistido.

## Visão operacional em camadas
- **Cânone (fonte de verdade sobre o mundo):** documentos oficiais do projeto; compilação de consulta em `docs/biblia_universo_e_historia.md`. Conteúdo aprovado é estável. Lacunas podem motivar **propostas de aprofundamento**, nunca alterações automáticas.
- **Roteiro/editorial:** `docs/capitulo_III/roteiro_editorial_aprovado_2026-12-04.md`; versão histórica de 28/10 em `.agents/skills/duas-luas-ilustracao/references/dialogos_aprovados.md`. Aprovação do texto não é aprovação da imagem.
- **Direção de arte:** `.agents/skills/duas-luas-ilustracao/references/direcao_visual.md`; referências reais das artes aprovadas 01–05 e 10A. Aderência ao cânone traduzida em **CHÃO** (mínimos), **TETO** (limites superiores) e **ZERO** (proibições).
- **Motor portátil de instruções:** `.agents/skills/duas-luas-ilustracao/SKILL.md` e `docs/guia_producao_artes_e_revista.md`. São instruções agnósticas quanto à ferramenta; não garantem um gerador conectado.
- **Execução:** preparar ficha da página → gerar prévia isolada → adicionar diálogos legíveis → auditar → solicitar aprovação humana → arquivar/publicar.
- **Qualidade/PDCA:** `docs/PDCA_producao_e_auditoria_capitulo_III.md`. Erro de geração volta para a produção; **lacuna de mundo** gera uma proposta de aprofundamento do cânone, sem mudança automática.
- **Evidências:** `docs/imagens_aprovadas_capitulo_III.json` e `assets/capitulo_III/aprovadas/`. Verificar hashes/arquivos ao usar; seis artes listadas como aprovadas. Prévia 06A não é arte aprovada.

## Estado e próximos passos (não presumir homologação)
- O roteiro da revista contempla **26 variantes de arte** para **20 posições de página por percurso**.
- Rota A 06A–10A, rota B 06B–10B; convergência na 11; escolha de ação 14A/14B.
- Existe uma execução bem-sucedida de GitHub Actions para arquivamento anterior. **Não equivale a uma homologação de geração/qualidade ponta a ponta.**
- Falta testar página não aprovada e conferir efetivamente os seis PNGs em revisão visual, além da portabilidade Gemini/other.
- Nenhum status de arte aprovada pode ser inferido apenas de um roteiro ou prompt.

## Como manter a trilha de decisões
A cada decisão de arquitetura:
1. Registrar no arquivo `ARVORE_DE_DECISOES.md` um nó **imutável** com ID sequencial, data, responsável pela decisão, problema, opções, escolha, motivo, dependências, arquivos afetados, efeitos, reversão e estado (APROVADA, PROPOSTA, SUPERADA).
2. Se aprovada, atualizar **este mapa** e os arquivos operacionais correspondentes, em commits associados. Se proposta, não fazer dela uma regra compulsória.
3. Se uma decisão for revista, adicionar novo nó com `substitui: DEC-...`, preservando o anterior e suas razões.
4. Mudanças de cânone seguem outro rito: proposta identificada pelo CHECK → avaliação do pai → eventual complemento aprovado, sem contradizer fatos anteriores.
5. Verificar que os arquivos realmente existem e podem ser reabertos no GitHub. Registrar SHA de commit quando houver.

## Caminho de volta
Histórico completo: página **History** deste arquivo e commits do GitHub. Marco inicial de recuperação desta conversa: branch `checkpoint/arquitetura-pdca-2026-12-04` (referência criada antes deste registro). O checkpoint é acessório; o principal é a sequência de nós de decisão.

## Centro de governança e propagação de decisões (DEC-006)
**Entrada principal de mudanças:** [`CENTRO_DE_GOVERNANCA.md`](CENTRO_DE_GOVERNANCA.md). **Histórico de escolhas:** [`ARVORE_DE_DECISOES.md`](ARVORE_DE_DECISOES.md). Uma decisão aprovada não fica isolada: é classificada, tem impacto analisado, gera modificações nos destinos pertinentes (direção artística, skill, roteiro, PDCA, artefatos), e passa por verificação antes de ser considerada implementada. Não há propagação automática homologada: esta é a regra de governança para execução por agentes. Nunca alterar fatos canônicos nem imagens aprovadas sem autorização específica.
