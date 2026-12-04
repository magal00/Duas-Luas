# Centro de Governança — O Mundo das Duas Luas
**04/12/2026 | Modelo de controle integrado de mudanças, inspirado nas práticas de governança de projetos do PMBOK.** Este é o ponto de entrada para gerir a arquitetura. Não é uma automação em funcionamento.

## Responsabilidades
**Pai (autor/decisor):** aprova ampliações canônicas, mudanças criativas e cada arte final. **Assistente/agente:** consulta as fontes, propõe impactos e executa apenas alterações autorizadas. **GitHub:** armazena versões e evidências. **PDCA:** confere a execução e abre não conformidades ou lacunas.

## Uma entrada, várias saídas
Toda proposta ou decisão entra aqui como solicitação com ID, data, categoria, origem, justificativa, estado, arquivos impactados e evidência. O responsável classifica e usa a matriz:
| Tipo de decisão | Fonte principal | Destinos previstos | Pode sincronizar sem nova aprovação? |
| --- | --- | --- | --- |
| Novo fato do mundo / lacuna | Bíblia e fontes oficiais | proposta editorial → Bíblia após aprovação → roteiro/direção/skill/PDCA se afetados | NÃO |
| Alteração de texto/narrativa | Roteiro aprovado e registro de mudanças | roteiro versionado → direção arte / voz / skill / checagens | NÃO, se afetar conteúdo aprovado |
| Direção visual / faixa chão-teto-zero | Bíblia + roteiro + artes aprovadas | direção visual → ficha de página → skill → CHECK | Somente ajustes técnicos já autorizados |
| Regra do processo | árvore de decisões + PDCA | arquitetura viva → guia → skill → testes | Conforme alcance da autorização; não alterar cânone |
| Problema de execução | relatório CHECK | nova prévia/prompt/skill/testes | Correção de cópia permitida; publicação exige aprovação |
| Aprovação de imagem | manifestação expressa do autor | manifesto → arquivo versionado → catálogo → PDF | NÃO presumir aprovação |

## Protocolo de decisão e sincronização
1. **ENTRADA:** registrar problema, objetivo, alternativas e decisão proposta; referenciar DEC-### da árvore.
2. **IMPACTO:** listar arquivos que devem mudar e aqueles que **não podem mudar**; conferir dependências e versões atuais.
3. **AUTORIZAÇÃO:** distinguir proposta de decisão expressamente aprovada; bloquear alterações canônicas, narrativas e artes aprovadas sem a autorização pertinente.
4. **PROPAGAÇÃO:** aplicar somente a arquivos afetados, criar commits rastreáveis citando DEC-###, preservar versões anteriores.
5. **VERIFICAÇÃO:** ler de volta arquivos alterados, validar links e referências cruzadas, checar integridade e rodar testes adequados.
6. **ENCERRAMENTO:** registrar commit, teste, aprovação, falhas e pendências; atualizar `ARQUITETURA_VIVA.md`. Sem testes ponta a ponta, marcar NÃO HOMOLOGADO.

## Modelo de ticket
```
ID: MUD-YYYY-NNN
Decisão vinculada: DEC-###
Categoria: CANONE | ROTEIRO | ARTE | PROCESSO | QUALIDADE | PUBLICACAO
Motivo / evidência:
Alternativas:
Escolha / aprovação:
Dependências:
Arquivos de origem:
Arquivos de destino:
Arquivos protegidos:
Responsável:
Estado: PROPOSTA | AUTORIZADA | IMPLEMENTADA | VALIDADA | BLOQUEADA
Commits:
Testes / resultados:
Reversão:
```

## Visão de uma execução portátil
Entrada: ID de página + versão de roteiro + arte aprovada de referência → compilar fatos canônicos, restrições CHÃO/TETO/ZERO e prompt → gerar uma imagem (se ferramenta externa disponível) → auditar PDCA → mostrar prévia ao autor → após aprovação, registrar, arquivar e eventualmente publicar. **Gemini, ChatGPT e outros modelos são possíveis executores, mas nenhum deles transforma esta documentação em serviço automático por si só.** Adaptadores e testes ainda precisam ser implementados e homologados.

## Riscos e pendências
- Conferência visual efetiva dos PNGs 01–05 e 10A ainda necessária; manifesto não substitui inspeção da imagem.
- Página 02 pode requerer nova diagramação de balões devido à revisão textual, sem sobrescrever o PNG aprovado.
- A automação de arquivamento existente não comprova geração e validação de nova arte de ponta a ponta.
- Portabilidade Gemini/outros agentes ainda não testada.
- Revisões do cânone só podem adicionar aprofundamentos aprovados, sem reescrever os acontecimentos existentes.

## Documentos vinculados
- [Mapa de arquitetura atual](ARQUITETURA_VIVA.md)
- [Árvore de decisões](ARVORE_DE_DECISOES.md)
- [Bíblia de consulta](../biblia_universo_e_historia.md)
- [PDCA](../PDCA_producao_e_auditoria_capitulo_III.md)
- [Guia de produção](../guia_producao_artes_e_revista.md)
- [Roteiro Capítulo III](../capitulo_III/roteiro_editorial_aprovado_2026-12-04.md)
