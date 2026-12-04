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

## Documento-mestre: objetivo, sistema e definição de pronto (DEC-007)
**Objetivo final:** entregar o Capítulo III — *Os Rastros da Queda* como uma revista interativa e ilustrada, com **20 posições de página por percurso e 26 artes distintas no catálogo**, preservando as bifurcações 06A–10A / 06B–10B e a escolha 14A/14B. Manter os diálogos do roteiro editorial versionado, unidade visual com as **seis artes aprovadas** (01–05 e 10A), continuidade com a Bíblia e experiência de jogabilidade/decisões. Guardar no GitHub os originais, prompts, estados, aprovações, versões e evidências de qualidade, de modo que o projeto possa ser retomado em outras ferramentas.

### Entradas obrigatórias e contratos
- **Cânone:** documentos oficiais e `docs/biblia_universo_e_historia.md` como índice interpretativo, não substituto das fontes.
- **Texto literal:** `docs/capitulo_III/roteiro_editorial_aprovado_2026-12-04.md`; conferir compatibilidade com PNGs já aprovados, principalmente a página 02. Narração e texto de balões são camadas distintas.
- **Referência visual:** PNGs aprovados no manifesto `docs/imagens_aprovadas_capitulo_III.json`, somente quando acessíveis e inspecionados; não inventar características visuais ausentes.
- **Direção de arte:** `.agents/skills/duas-luas-ilustracao/references/direcao_visual.md`; compilar por página os parâmetros CHÃO (elementos que precisam estar), TETO (limite de elementos secundários) e ZERO (bloqueios canônicos). Ajustam prompts e critérios verificáveis, não probabilidades internas garantidas.
- **Jogabilidade:** as duas rotas de exploração convergem na 11; as opções da 14 são alternativas de ação, não continuação das rotas. Preservar escolhas, transições, avanço e retorno apropriados sem substituir interfaces previamente aprovadas por formatos não autorizados.

### Componentes / papéis lógicos (não presumir agentes executáveis)
1. **Orquestrador:** lê ID e versão da página, consulta árvore de decisões e aponta arquivos de origem, estado e próximos portões; pode ser ChatGPT, Gemini, Codex ou agente compatível.
2. **Guardião do cânone:** separa fatos conhecidos, propostas, bastidores e elementos ainda não revelados; aponta lacunas sem inventar fatos.
3. **Compilador artístico:** monta briefing por página e restrições CHÃO/TETO/ZERO com referências e evidências.
4. **Gerador/diagramador:** cria uma arte-base por chamada quando houver motor disponível, adiciona textos em camada editável e guarda a prévia com ID e versão.
5. **Auditor PDCA:** executa C1–C6: arquivo, texto literal, visual, continuidade, aprovação humana e publicação; não aprova visual automaticamente.
6. **Publicador:** somente após aprovação expressa, guarda arquivos, registra manifesto, hashes e links. Publicação e PDF finais exigem todas as páginas pertinentes verificadas.
Estes são **papéis funcionais**, não comprovação de seis agentes implantados. A integração automatizada permanece pendente.

### Fluxo de produção e prova
`ID → fontes canônicas + roteiro + artes aprovadas → ficha da página → prompt versionado → prévia de imagem → balões conferidos → CHECK C1–C4 → aprovação expressa C5 → gravação no GitHub + hash + leitura de retorno C6 → catálogo e sequência interativa/PDF → PDCA de melhoria`.
Erros de execução geram correção de prévia; lacunas de mundo produzem proposta de aprofundamento, nunca alteração automática do cânone. Cada nova decisão de arquitetura deve gerar nó DEC-### e análise de impacto no Centro de Governança.

### Critérios de aceitação do projeto
- **26/26 variantes catalogadas**, IDs corretos e 20 posições coerentes em cada percurso, sem duplicar indevidamente as variantes.
- **100% do texto conferido**, falas e narrador nos lugares corretos, sem troca de locutor, cortes ou invenções.
- **Zero violações canônicas ou revelações antecipadas** e continuidade consistente de personagens, cavalos, equipamentos e ambientes.
- **26 artes aprovadas expressamente** para considerar o catálogo completo; nenhuma prévia substitui aprovação.
- **Jogabilidade comprovada** por teste das duas rotas e das escolhas da 14, incluindo convergência na 11 e sequência até a página 20.
- **Rastreabilidade:** para cada arte, identificação, versão, prompt, arquivo real, hash verificável, decisão de aprovação e link GitHub; recuperação em outro ambiente testada.
- **Teste de portabilidade:** novo executor lê a documentação e realiza ao menos uma geração piloto com conferência PDCA sem depender deste histórico de chat.

### Próximo marco prioritário: homologação técnica M1
Usar a **página 06B** como piloto, pois não possui arte aprovada: elaborar ficha baseada no cânone e nas artes de referência; executar uma geração, checar C1–C4 e apresentar prévia para aprovação C5; só então publicar e verificar retorno C6. Fazer teste de navegação A/B e 14A/14B em ambiente suportado. Ainda **não homologado**: a execução bem-sucedida anterior no GitHub foi de arquivamento, não de produção fim a fim.
