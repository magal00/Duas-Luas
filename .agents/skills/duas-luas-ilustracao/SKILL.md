---
name: duas-luas-ilustracao
description: Produzir e revisar uma página por vez da revista Capítulo III — Os Rastros da Queda, fiel ao roteiro aprovado; preservar variantes de rotas e aprovações.
---

# Duas Luas — produção e revisão de páginas

## Referências obrigatórias
1. Leia `docs/capitulo_III/roteiro_editorial_aprovado_2026-12-04.md` (caminho na raiz do repositório) como versão editorial aprovada mais recente. O arquivo `references/dialogos_aprovados.md` é a versão histórica de 28/10/2026 e deve permanecer intacto. Não alterar falas aprovadas por conta própria. Antes de publicar uma arte existente, conferir os balões contra a revisão, sobretudo página 02; diferenças exigem correção visual aprovada, sem sobrescrever o original.
2. Leia `references/direcao_visual.md` e o guia `docs/guia_producao_artes_e_revista.md` na raiz do repositório.
3. Consulte `docs/imagens_aprovadas_capitulo_III.json` e os arquivos reais de `assets/capitulo_III/aprovadas/`. O registro histórico `controle_paginas.json` do ZIP pode estar desatualizado: o GitHub comprova aprovação das páginas 01–05 e 10A.
4. Consulte `docs/biblia_universo_e_historia.md` para continuidade e limites de revelação.

## Mapeamento
- 01–05: páginas comuns e aprovadas;
- 06A–10A: rota A — Passagem Fria; 06B–10B: rota B — Terras de Cinza;
- 11–13: páginas comuns, com convergência na 11;
- 14A/14B: alternativas de combate, NÃO prolongamentos das rotas A/B;
- 15–20: páginas comuns. Todas as variantes devem manter seu ID exato no arquivo e na imagem.

## Fluxo
1. Ao receber um ID, verifique o roteiro e extraia **todas** as falas da página escolhida. Não presumir que a página seguinte é a variante de outra rota.
2. Antes da geração, compile a ficha ALTA/BAIXA/ZERO por página segundo a seção **Parâmetros derivados do cânone** em `references/direcao_visual.md`: ALTA reforça o que deve prevalecer, BAIXA reduz motivos secundários e ZERO bloqueia contradições canônicas. Cite o trecho do roteiro/Bíblia que sustenta cada restrição. Estas faixas não são probabilidades numéricas garantidas. Prepare uma imagem por geração, vertical e cinematográfica, com enquadramentos variados e balões em português. Use referências aprovadas sem substituir originais.
3. Não mostrar a fera antes da página 12, fragmentos metálicos antes da 17 ou a grande estrutura antes da 19. Não revelar que a estrutura é uma nave no Capítulo III.
4. Quando falas embutidas na imagem estiverem erradas, gerar arte sem texto e aplicar balões com texto editável e conferido. Nunca omitir ou alterar falas para caber.
5. Validar título, ID, rota, falas, ordem, cena e visual; em caso de erro bloquear o avanço.
6. A imagem gerada é prévia: somente aprovação explícita do autor a torna aprovada. Não sobrescrever `assets/capitulo_III/aprovadas/`.
7. Salvar arquivos com nomes como `cap03_pagina_06B_v01.png`, mantendo o original e o histórico das versões. Publicar no GitHub e no PDF final apenas após validar o arquivo e o status.

## Limites técnicos
A skill é um procedimento, não uma ferramenta de geração. Para criar imagens o Codex precisa de uma ferramenta de imagem efetivamente conectada. Não simular geração, revisão ou publicação. O pipeline automatizado deve parar se houver falha; não prometer ausência absoluta de erros nem aprovação implícita.