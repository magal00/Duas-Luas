# GUIA DE PRODUÇÃO — ROTEIRO, ARTE, REVISÃO E PUBLICAÇÃO
**O Mundo das Duas Luas — procedimento reproduzível, edição 2026-12-04**

## Objetivo
Criar uma revista ilustrada a partir de **diálogos aprovados**, **uma imagem por geração**, com revisão rigorosa, downloads individuais e edição em PDF. O processo visa reduzir erros, mas **nenhum gerador garante zero falhas**: divergência interrompe a publicação.

## 1. Onde estão as fontes
- Bíblia/linha mestra: `docs/biblia_universo_e_historia.md` e documentos oficiais DOCX do projeto.
- Roteiro único vigente de diálogos: `docs/capitulo_III/roteiro_editorial_aprovado_2026-12-04.md`. A versão de outubro em `.agents/skills/duas-luas-ilustracao/references/dialogos_aprovados.md` é histórica.
- Direção visual: `.agents/skills/duas-luas-ilustracao/references/direcao_visual.md`.
- Instruções do Codex: `.agents/skills/duas-luas-ilustracao/SKILL.md`.
- Imagens aprovadas: `assets/capitulo_III/aprovadas/`.
- Manifesto de aprovação: `docs/imagens_aprovadas_capitulo_III.json`.
- Última página: seção 20/20 do roteiro vigente; não há transcrição paralela ativa.
- Workflow existente: `.github/workflows/publicar-imagens-aprovadas.yml`.

## 2. Mapa editorial e navegação
Páginas 01–05 comuns; rotas alternativas 06A–10A (Passagem Fria) e 06B–10B (Terras de Cinza); encontro 11; páginas 12–13 comuns; escolha de combate 14A/14B; sequência 15–20. O rótulo da variante deve constar da arte: **08A/20** ou **08B/20**, nunca apenas 08/20. Uma rota de leitura escolhe A ou B, mas o acervo preserva todas as variantes.

## 3. Etapas por página
1. Identificar ID desejado no roteiro; recuperar **título e todas as falas** sem reescrever ou corrigir em silêncio.
2. Examinar a cena imediatamente anterior e posterior para **não antecipar eventos** e manter continuidade.
3. Consultar referências dos personagens e equipamentos: anão com dois machados físicos; mago com espada/escudo físicos e manto violeta. Sem magia ou tecnologia ativa.
4. Definir composição vertical cinematográfica com um quadro principal e complementos apenas se necessários; evitar repetição visual.
5. **Gerar exatamente uma imagem por solicitação/geração**. Se não houver ferramenta de imagens instalada, preparar prompt e indicar dependência — não alegar geração.
6. Conferir visualmente: número/rota, título, personagens, ordem de eventos, objetos proibidos, todos os balões **literalmente** e vinculação de cada fala ao personagem.
7. Se texto falhar, criar **arte-base sem letras** e montar balões em camada de texto editável; conferir novamente. Jamais omitir, resumir ou inventar falas.
8. Entregar prévia com identificador de versão. Na fila das 19 pendências do Capítulo III, seguir `docs/TRANSFERENCIA_WORK_DUAS_LUAS.md` (05/12/2026): não exigir aprovações intermediárias de rotina; validação técnica não equivale a aprovação humana, que continua necessária para publicação definitiva.
9. Após aprovação, preservar original, registrar caminho/identificador, versão e data, e publicar em `assets/capitulo_III/aprovadas/` sem sobrescrever aprovações antigas.

## 4. Estados
- **PENDENTE**: sem arte pronta verificável.
- **GERADA**: imagem existe, ainda não aprovada.
- **CORRIGIR**: inconsistência detectada; não avançar automaticamente.
- **APROVADA**: aprovação visual explícita, com arquivo final identificável.
- **PUBLICADA**: arquivo validado e incluído na edição liberada.
O texto aprovado pode coexistir com a arte pendente.

## 5. Restrição de revelações
No Capítulo III a fera não aparece antes de 12; fragmentos metálicos não aparecem antes de 17; estrutura monumental aparece na 19; som interno na 20. Não mostrar interior de nave, tripulantes nem identificar estrutura como nave no capítulo. Causa dos eventos permanece desconhecida pelos protagonistas. A virada para o tripulante humano pertence a etapa posterior planejada.

## 6. Nomenclatura
`cap03_pagina_06B_v01.png` (prévia), `cap03_pagina_06B_prompt.md` (instrução), `pagina_06B.png` (arte aprovada), sempre com variante correta. Guardar JPGs de referência separadamente e jamais confundi-los com páginas finais.

## 7. Conferência e registro de imagens
Auditar arquivos existentes e manifesto; verificar que links abrem e correspondem ao ID; comparar hash/checksum quando há cópia, sem afirmar igualdade não testada. **Verificadas no GitHub neste momento:** páginas aprovadas **01, 02, 03, 04, 05 e 10A**. As demais não devem ser apresentadas como aprovadas sem registro expresso.

## 8. Catálogo e PDF
Montar relatório com miniatura de cada página/variante, identificador, título, status (aprovada, gerada, corrigir, pendente) e local do arquivo; usar somente miniaturas que correspondam a arquivos realmente presentes. Antes da edição final, validar páginas em sequência, numeração, qualidade, diálogos e escolhas de rota. A revista PDF de cada percurso contém **uma opção por bifurcação**; um catálogo de auditoria pode conter todas as variantes. Gerar PDF completo apenas quando os arquivos exigidos estiverem presentes e conferidos.

## 9. Execução no Codex
`Use $duas-luas-ilustracao; consulte roteiro e direção visual; prepare a página 06B; gere uma única imagem somente se houver ferramenta de imagens conectada; revise número e balões; não altere páginas aprovadas.`

A skill instrui o agente, mas **não** fornece por si só o motor de imagens nem aprovação automática. O GitHub registra e versiona, não gera ilustrações sozinho. A rotina de publicação existente deve ser testada num ambiente com permissões, sem tocar nos originais.

## 10. Melhorias e limites atuais
Recomendação: validar a montagem do PDF com ilustrações aprovadas e testes de revisão antes de habilitar avanço automático. Os cinco JPGs de referência do ZIP e utilitário de página podem exigir transferência separada por serem binários/código; até confirmação de leitura de volta não tratá-los como instalados. Jamais substituir a documentação oficial anterior por esta compilação sem aprovação.