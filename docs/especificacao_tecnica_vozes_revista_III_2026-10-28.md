# Especificação técnica de voz e revista — Capítulo III

Registro de 28/10/2026. Versão completa disponível no arquivo `Especificacao_Tecnica_Vozes_Revista_III_2026-10-28.md` entregue no chat. A especificação cobre: vozes e interpretação, segmentação, sincronização, iPhone/Safari, segurança, fluxo de revisão e prompt mestre de implementação.

Estado: **documento de produção; síntese de voz e integração não executadas nem homologadas**.

Fonte editorial única vigente: `docs/capitulo_III/roteiro_editorial_aprovado_2026-12-04.md`. O DOCX de outubro é referência histórica, não fonte ativa. **Textos das páginas 01–20 aprovados (não equivale a aprovação das artes)**, incluindo variantes 06A–10A, 06B–10B, 14A e 14B. Narração integral deve ser consolidada antes de geração, pois o documento de diálogos não a inclui inteira.

**Nota:** a contagem correta, conforme enumeração atual, é 20 páginas por percurso e 26 nós únicos (5+10+3+2+6). Não nomear a estrutura colossal como nave antes da revelação.

## Tarefas do agente programador
1. Ingerir fontes aprovadas e apontar narrações faltantes.
2. Separar cada página em narrador/anão/mago/SFX/silêncio.
3. Testar vozes expressivas em PT-BR, nunca ler nomes de locutores.
4. Gerar clips pré-gravados em backend com credenciais seguras e cache.
5. Sincronizar balões HTML e narração por segmento; permitir texto OFF/ON.
6. Testar navegação, rotas, áudio iOS Safari e fallback manual de play.
7. Requerer aprovação humana das vozes e imagens antes de publicar.

Consultar o documento técnico completo antes de implementar.

## Limites de continuidade — 15/12/2026
Esta especificação é proposta técnica histórica e complementar, não substitui o Motor de Capítulos aprovado. A interface HTML e a produção de áudio em backend não estão homologadas; preservar a leitura nativa no iPhone e o modelo de revelação/continuação. Não implementar serviço pago ou ativar API sem autorização. A narração original integral e a especificação técnica completa ainda precisam ser localizadas; usar as locuções aprovadas na revisão de dezembro sem inventar transcrições ausentes.
