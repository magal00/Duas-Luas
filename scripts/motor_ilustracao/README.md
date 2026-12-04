# Motor de ilustração — protótipo de validação v0.1
Data: 2026-12-04. Proposta técnica experimental, não altera a skill vigente nem autoriza produção em escala.

Executar na raiz: `node scripts/motor_ilustracao/cli.mjs plan`, `node scripts/motor_ilustracao/cli.mjs test`, `node scripts/motor_ilustracao/cli.mjs audit [evidencia.json]`.

## Resultado desta rodada
16/16 testes lógicos passaram no executor JavaScript usado para criar o commit, executando as mesmas funções gravadas em motor.mjs. O CLI Node no checkout e o CI GitHub ainda não foram executados. Testes negativos usam evidências simuladas, não visão computacional. A evidência da nova 06B foi transcrita da inspeção assistida anterior; integridade, dimensões e SHA-256 foram conferidos localmente nesta rodada.

Fila: 06B, 07A, 07B, 08A, 08B, 09A, 09B, 10B, 11, 12, 13, 14A, 14B, 15, 16, 17, 18, 19, 20. Protegidas: 01, 02, 03, 04, 05, 06A, 10A. Arquivadas: 01, 02, 03, 04, 05, 10A. Pilotos propostos: 06B, 07A, 07B, 08B. Fila é planejamento, não autorização de regenerar históricos antes de conferir.

Resultado 06B: CORRIGIR; falhas: VISUAL_typography; pendências: VISUAL_identity, VISUAL_equipment, INDEPENDENT_AUDIT, HISTORICAL_REFERENCES. Tipografia marcada como fora do perfil proposto (serifada itálica). Este é critério experimental de calibração, não reprovação canônica. Identidade e equipamento permanecem indeterminados. A auditoria automatizada valida registros, não lê os pixels. Não homologado.

## Próximos incrementos
- Integrar gerador com acesso a referências reais e armazenamento persistente; gerar uma arte por ciclo.
- Integrar auditor visual separado que extraia texto, locutor e evidências sem receber a resposta esperada; comparar posteriormente com o roteiro. Calibrar falsos positivos/negativos.
- Fixar perfil tipográfico e layout com camada editorial determinística, quando necessário. Novos testes em 06B, 07A, 07B e 08B antes de escalar.
- Integrar publicação binária, checkpoints, limite de tentativas e revisão em lote. Nenhuma imagem é aprovada automaticamente. Não modificar as sete já aprovadas.

## Limites
O protótipo não chama gerador, não extrai texto da imagem, não verifica os bytes a partir do JSON, não envia PNG e não modifica o manifesto. Os hashes são metadados de evidência; integridade precisa ser atestada por leitura real. O status técnico não equivale a autorização de publicação. A página 02 já aprovada precisa de conferência de compatibilidade com revisão de dezembro, sem regeneração automática.
