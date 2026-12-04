# PDCA — Produção, conferência e melhoria contínua
**Projeto O Mundo das Duas Luas — Capítulo III: Os Rastros da Queda**  
**Versão proposta 0.1 — 04/12/2026**  
**Natureza:** processo de produção, não alteração de cânone. Pendências e critérios propostos para validação do autor.

## Objetivo e problema
Reproduzir a revista com alta fidelidade: páginas individuais, roteiro literal, direção de arte consistente, bifurcações corretas, arquivo individual para baixar, aprovação expressa e PDF consolidado. Erros anteriores a evitar: imagem sem diálogos; página 06A não exibida; 08A e 09A reunidas na mesma imagem; numeração/rota omitidas; balões incorretos; elementos futuros antecipados; confusão entre imagem gerada e aprovada.

## Ciclo PDCA em duas camadas
**Macro (projeto):** planejamento do capítulo → produção dos lotes → auditoria do catálogo inteiro → padronização e melhoria das instruções.
**Micro (cada página):** P → D → C → A, antes de liberar a próxima página. **C é obrigatório**; a automação NÃO pode avançar com erro.

### P — PLAN / Planejar
**Portão P1, roteiro:** identificar ID, título, rota A/B quando houver, texto literalmente aprovado, acontecimentos permitidos e proibidos, início e fim da cena. Verificar ordem:
- 01–05: comuns;
- 06A–10A: Passagem Fria; 06B–10B: Terras de Cinza;
- 11–13: convergência e fera;
- 14A/14B: alternativas de combate;
- 15–20: continuidade comum.
**Portão P2, arte:** ficha de aparência do anão, mago, equipamentos físicos, cavalos, ambiente e proporção vertical; 1 página por imagem; indicar enquadramento, quadros e balões.
**Evidência:** ficha de produção vinculada à página, roteiro de referência e prompt versionado. **Responsável:** assistente/Codex prepara; pai aprova mudanças editoriais.

### D — DO / Executar
**Portão D1:** gerar **uma única arte por geração**; salvar original com ID/versão; registrar data, ferramenta e prompt. **D2:** aplicar falas (se necessário, como texto editável sobre arte limpa) sem resumir, omitir nem misturar personagens. O gerador pode errar grafia: não declarar precisão sem inspeção.
**Evidência:** caminho real do arquivo, versão e imagem acessível. **Estado:** GERADA — não aprovada.

### C — CHECK / Conferir
**Portão C1 — Integridade:** o arquivo abre, não está corrompido, é individual, tem orientação correta; ID e rota no nome e na página conferem.
**C2 — Texto:** comparar diálogo da página com a fonte **linha a linha**: contagem, ordem, pontuação, identificação da fala, legibilidade, ausência de extras e de cortes.
**C3 — Visual:** personagens e equipamentos fiéis, proporções, cenários, objetos e direção visual consistentes.
**C4 — Continuidade:** nada de magia ativa; fera não antes da 12; fragmento metálico não antes da 17; estrutura monumental não antes da 19; não identificar nave ao leitor/personagens no III.
**C5 — Aprovação:** mostrar prévia ao pai; aprovação explícita para a versão exata. Evidenciar link/arquivo do que foi aprovado.
**C6 — Publicação:** confirmar cópia no GitHub, manifestos atualizados, hash conferido quando aplicável. Auditoria de PDF verifica número total, variantes e ausência de páginas repetidas.
**Saída:** APROVADA, CORRIGIR, ou PENDENTE. Falhou qualquer critério crítico? **Bloquear avanço e PDF final**.

### A — ACT / Agir e padronizar
Corrigir apenas cópias/novas versões; jamais sobrescrever aprovado sem autorização. Registrar causa raiz, ação corretiva, nova validação e regra preventiva na skill/guia quando a alteração for autorizada. Se nova regra alterar a experiência já aprovada, mantê-la como **proposta** até aprovação.

## Matriz de conferência para cada página
| Critério | Como validar | Falha bloqueia? |
|---|---|---|
| ID e variante | Roteiro × filename × arte | Sim |
| Diálogo | Comparar 100% das falas, pontuação e atribuição | Sim |
| Imagem individual | 1 arquivo por página, sem junção | Sim |
| Continuidade visual | Aparência, armas, cavalos, cenário | Sim |
| Revelações | Respeitar marcos narrativos | Sim |
| Integridade | PNG abre, legível, hash/caminho registrados | Sim |
| Aprovação | Autor confirma versão precisa | Sim, para publicar |
| PDF | Só aprovadas, sequência e rota definidas | Sim |

## Quadro de acompanhamento (modelo)
Campos por item: `ID da página | rota | status texto | status imagem | arquivo/versão | checagem C1–C6 | responsável | problema detectado | ação corretiva | aprovação/data | link GitHub`.
Status: **PENDENTE → PLANEJADA → GERADA → EM CONFERÊNCIA → CORRIGIR (se falhar) → APROVADA → PUBLICADA**. O estado CORRIGIR volta para D com nova versão.
**Base verificada em 04/12/2026:** seis PNGs arquivados como aprovados nas páginas **01, 02, 03, 04, 05, 10A**. Demais páginas exigem auditoria de arquivos históricos, sem presumir aprovação.

## Marcos de avanço e auditoria
- **M0 — Inventário e base confiável:** textos, imagens, direção visual, aprovações e faltantes catalogados. Entrega: catálogo inicial auditável.
- **M1 — Protótipo validado:** selecionar página pendente (ex.: 06B), gerar 1 arquivo, validar C1–C5 e registrar feedback. Entrega: um ciclo completo testado.
- **M2 — Produção controlada:** uma página por geração, sem mudar roteiros aprovados. Entrega: arquivos individuais e registros.
- **M3 — Auditoria editorial integral:** conferir todas as 26 variantes (20 posições na revista, com bifurcações). Entrega: catálogo com miniaturas e estados.
- **M4 — Edição PDF:** montar versões de percurso definidas pelo autor; comprovar ausência de lacunas, página trocada, corte e balão faltante.
- **M5 — Melhoria contínua:** consolidar causas das falhas, atualizar regras e versionar guia e skill **somente conforme aprovação**.

## Indicadores sugeridos (metas são propostas)
- **Cobertura:** páginas com status verificável ÷ todas as variantes.
- **Fidelidade textual:** páginas com 100% das falas corretas ÷ páginas auditadas. **Meta para publicação: 100%.**
- **Aprovação visual:** imagens aprovadas ÷ páginas necessárias para o percurso.
- **Retrabalho:** imagens refeitas ÷ imagens geradas.
- **Incidentes de continuidade:** quantidade de antecipações/trocas por lote. **Meta de publicação: zero incidentes críticos.**
- **Rastreabilidade:** páginas aprovadas com link, versão e aprovação registrados ÷ aprovadas. **Meta: 100%.**

## Cartão de não conformidade
`INC-ID | página | etapa | defeito encontrado | evidência | gravidade | provável causa | ação corretiva | responsável | resultado do reteste | encerramento aprovado`.

## Regras de operação
- O diálogo aprovado é a fonte exata; a Bíblia compilada é guia de consulta, não substituto da fonte.
- Preservar originais e decisões aprovadas. Diferenciar proposta, produção, cânone e evolução.
- Não depender de memória do chat: registrar decisões persistentes no GitHub.
- Automação não equivale a execução autônoma ilimitada; requer ferramenta de geração de imagem e validação real de cada arte.
- Autor aprova a imagem e mudanças de cânone; assistente organiza tarefas, prepara e audita.
- A implementação dos **portões PDCA neste arquivo é proposta operacional**, sujeita a validação, não uma mudança automática do Motor de Capítulos vigente.

## Próximo registro recomendado
Criar catálogo mestre (CSV/JSON) com IDs e colunas da matriz. Iniciar auditoria das páginas já disponíveis; marcar as seis aprovadas, conferir roteiro literal e registrar lacunas. Só depois produzir/avançar.
