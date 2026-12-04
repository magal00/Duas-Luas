# Árvore de decisões arquiteturais — Duas Luas
**Registro inicial: 2026-12-04.** Os registros abaixo documentam escolhas expressas pelo autor nesta conversa; não são fatos novos do mundo ficcional. Cada decisão futura ganha ID e commit próprios. Não reescrever decisões anteriores: criar nó sucessor com campo `substitui`.

## Esquema de cada nó
`ID | data | origem | pai | estado | problema | alternativas | decisão | justificativa | dependências | destinos a sincronizar | evidência | reversão/substituição`.
Estados: APROVADA, PROPOSTA, SUPERADA. O autor aprova fatos narrativos, alterações criativas e artes. Uma instrução de execução não aprova imagens automaticamente.

### DEC-001 — GitHub como registro persistente
- **Pai:** raiz; **estado:** APROVADA; **origem:** discussão sobre portabilidade e recuperação.
- **Problema:** evitar dependência da memória de um assistente.
- **Alternativas:** memória de chat; arquivos independentes; repositório versionado.
- **Decisão:** decisões e fontes ficam no GitHub; cada agente consulta o repositório antes de agir.
- **Destinos:** arquitetura viva, documentação de entrada, inventário e histórico.
- **Reversão:** novo nó; manter versões anteriores.

### DEC-002 — O cânone é preservado; lacunas podem ser aprofundadas
- **Pai:** DEC-001; **estado:** APROVADA; **origem:** correção explícita do autor.
- **Problema:** como tratar falta de detalhes do mundo identificada no CHECK.
- **Alternativas:** alterar cânone automaticamente; ignorar lacunas; abrir proposta.
- **Decisão:** CHECK sinaliza lacuna de universo, mas não altera fato aprovado; ACT encaminha proposta de aprofundamento ao autor. Defeito técnico é tratado separadamente.
- **Dependências:** Bíblia e registro canônico; **destinos:** PDCA, protocolo de mudanças, direção de arte quando aprovado.

### DEC-003 — Chão, teto e zero nos parâmetros visuais
- **Pai:** DEC-002; **estado:** APROVADA como processo, eficácia ainda não homologada.
- **Problema:** como orientar a geração a produzir imagens do universo correto.
- **Alternativas:** prompts livres; lista genérica de estética; faixas de orientação fundamentadas no cânone.
- **Decisão:** CHÃO = presença mínima/prioridade; TETO = limite de elementos secundários; ZERO = proibições canônicas. Não são probabilidades internas garantidas.
- **Destinos:** direção visual, skill, ficha de geração, auditoria PDCA.

### DEC-004 — PDCA com dois tipos de saída
- **Pai:** DEC-003; **estado:** APROVADA como princípio de processo; execução ponta a ponta PENDENTE.
- **Problema:** evitar confundir falha de imagem e lacuna do universo.
- **Decisão:** erro de produção → corrigir arte/prompt/skill e retestar; lacuna de construção do mundo → proposta de aprofundamento, decisão do autor, só depois incorporação às fontes autorizadas.
- **Destinos:** plano PDCA e registro de não conformidades.

### DEC-005 — Arquitetura viva e árvore de decisões
- **Pai:** DEC-001; **estado:** APROVADA.
- **Problema:** ter caminho de volta em cada pequena decisão, não somente um backup.
- **Decisão:** mapa da arquitetura apresenta o estado atual; árvore registra razões e bifurcações; Git preserva versões.
- **Destinos:** este arquivo e `ARQUITETURA_VIVA.md`.

### DEC-006 — Centro de governança / controle integrado de mudanças
- **Pai:** DEC-005; **estado:** APROVADA como direção arquitetural, implementação técnica PROPOSTA.
- **Problema:** decisões tomadas em um ponto precisam se refletir na direção de arte, na skill, no roteiro e/ou no controle de qualidade sem depender de lembranças.
- **Alternativas:** cada agente edita o que quiser; sincronização invisível; controle central com matriz de impacto e validação.
- **Decisão:** `CENTRO_DE_GOVERNANCA.md` é a entrada de controle: identifica categoria, avalia impactos, lista arquivos de destino, exige verificação de consistência e aponta o que depende de autorização. Nenhuma atualização automática de cânone ou de arte aprovada.
- **Destinos:** centro de governança; arquitetura viva; futuras automações e verificadores.
- **Limitação:** o documento coordena decisões, mas ainda não é um motor executável homologado.
