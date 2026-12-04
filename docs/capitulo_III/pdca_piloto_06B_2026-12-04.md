# PDCA M1 — página piloto 06B/20: Entre árvores queimadas
**Data:** 2026-12-04  
**Status:** PRÉVIA GERADA E DIAGRAMADA; NÃO APROVADA; HOMOLOGAÇÃO PENDENTE.

## Entradas verificadas
- Roteiro: `docs/capitulo_III/roteiro_editorial_aprovado_2026-12-04.md`, página 06B, **12 falas**.
- Direção: `.agents/skills/duas-luas-ilustracao/references/direcao_visual.md`.
- Imagens anteriores: manifesto `docs/imagens_aprovadas_capitulo_III.json` aponta seis PNGs aprovados; **os arquivos binários não foram inspecionados**, pois a tentativa de baixar uma referência nesta execução falhou.
- Restrições: rota B com árvores queimadas/arrancadas, cavalos marrom e claro, anão com machados físicos, mago de manto púrpura, sem magia ativa, fera, fragmento metálico ou grande estrutura.

## Execução DO
- Gerada uma única arte-base cinematográfica com anão, mago, cavalos e floresta queimada.
- Preparada uma prévia de página vertical com título `06B/20 — ENTRE ÁRVORES QUEIMADAS` e transcrição editorial das 12 falas, com duas colunas e conteúdo de imagem separado das letras.
- Nome da prévia local: `cap03_pagina_06B_v01_PREVIA.png`.
- Tamanho da página: **1680 × 2250 pixels**.
- SHA-256 do arquivo final local: `640748810e9b007d14d067ada857dcd4847580b5be879c2f092a8549b2ff1cda`.
- Esta conexão de GitHub utilizada aqui só permitiu alterações de arquivos de texto; **o PNG de prévia não foi publicado no repositório**. O link ao arquivo foi disponibilizado na conversa de origem, e não equivale a um URL GitHub recuperável.

## CHECK (resultado honesto)
| Controle | Resultado | Evidência / pendência |
| --- | --- | --- |
| C1 arquivo e orientação | PASSOU localmente | PNG abre, vertical e nome contém 06B |
| C2 texto literal | PASSOU na montagem determinística | 12 falas reproduzidas do roteiro, em ordem e com locutores; conferência visual humana ainda recomendada |
| C3 identidade artística | PARCIAL | Características do brief presentes; comparação com os seis PNGs reais ainda não realizada |
| C4 continuidade e spoilers | PASSOU na inspeção da prévia | Sem magia ativa, fera, fragmento ou estrutura; floresta queimada |
| C5 aprovação humana | PENDENTE | Prévia não foi aprovada |
| C6 prova de ida e volta no GitHub | PENDENTE | O PNG de arte não está no repositório e não teve hash verificado por download |
| Jogabilidade A/B e escolha 14A/14B | NÃO TESTADO | Fora do piloto visual inicial |

## ACT e bloqueios
1. Inspecionar fisicamente os PNGs aprovados e comparar rostos, equipamentos, acabamento, pintura e paleta.
2. Obter avaliação do autor sobre a prévia (aprovar, refazer ou corrigir), sem alterar as seis imagens antigas.
3. Publicar a versão **que for expressamente aprovada** por um canal capaz de escrever binários no GitHub; reler arquivo e conferir SHA-256.
4. Testar a jogabilidade e a portabilidade em outro executor/ambiente.
5. Só liberar produção em escala depois de encerrar esses bloqueios.

**Conclusão:** o piloto demonstrou geração de arte-base e montagem de página com texto, mas NÃO certificou semelhança às referências nem a homologação ponta a ponta.