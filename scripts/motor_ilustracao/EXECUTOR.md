# Executor experimental v0.2 — produção e auditoria
A configuração adiciona um executor Node 22 sem dependências externas. API de imagens /images/edits com referências reais e auditoria em /responses. Documentação: https://developers.openai.com/api/docs/guides/image-generation e https://developers.openai.com/api/docs/guides/images-vision.

## Executar
- `node scripts/motor_ilustracao/runner.mjs preflight`: não usa API; valida hashes e presença da credencial, mostra bloqueios.
- `node scripts/motor_ilustracao/runner.mjs pilot`: quatro páginas de calibração, até três gerações por página, para no primeiro bloqueio. Auditoria em duas chamadas separadas (transcrição cega e revisão contextual). As respostas de visão podem errar; nenhum status é aprovação humana.
- `node scripts/motor_ilustracao/runner.mjs batch`: somente com checkpoints válidos dos pilotos e MOTOR_SCALE_APPROVED=yes após homologação expressa do autor. Reutiliza o diretório de saída, não regenera as sete protegidas. Não liberar até validar testes reais e revisar limites.
- Variáveis: OPENAI_API_KEY (secret, nunca commit), IMAGE_MODEL e VISION_MODEL opcionais, MOTOR_OUT (diretório persistente, fora de aprovadas).
- GitHub Actions: workflow Motor de ilustração — testes e piloto; push roda apenas testes e preflight sem chamada paga. Disparo manual pilot exige secret e pode gerar até 12 imagens, além das auditorias. Artefatos ZIP preservam prévias/logs durante 30 dias; recuperar em MOTOR_OUT para retomada local. Não existe ainda publicação binária definitiva automática.
- Referências: seis PNGs arquivados verificados por SHA-256; 06A aprovada ainda precisa ser arquivada, não será regenerada. O verificador PNG verifica assinatura, dimensões e final; decodificação integral e CRC precisam de etapa adicional.
- Sem conexão real/credencial e teste de geração, não declarar homologado. Esta é proposta operacional; não altera roteiro, skill ou aprovações. Modelos configuráveis e disponibilidade depende do projeto API. Não imprimir chave ou resposta bruta de erro.

## Limitações
Ainda não calibrado com positivos/negativos em pixels reais por auditor independente. A etapa contextual verifica aparência e continuidade, não garante ausência de falhas. Checkpoints locais e artefatos não equivalem a retomada automática entre runs. Não há publicação em aprovadas nem escala disparada automaticamente. O procedimento humano de aprovação permanece.

## Incremento v0.3 experimental — integridade e retomada
- Verificação real da estrutura PNG, CRC dos chunks, fluxo descomprimido, dimensões e filtros de linha (não é renderização visual). Testes com PNGs sintéticos, incluindo corrupção intencional.
- Checkpoint vinculado a roteiro, parâmetros, modelos, versão do executor e hashes das referências. Reexecuta a validação lógica sobre a evidência; não substitui auditor visual. Uma alteração invalida os checkpoints anteriores por segurança; preserve-os como histórico e use nova pasta para recalibrar.
- Workflow aceita `checkpoint_run` para recuperar o artefato de execução anterior. `batch` exige o ID da execução anterior, confirmação explícita `scale_approved`, e quatro pilotos tecnicamente válidos no artefato. O usuário ainda precisa homologar artisticamente antes de marcar a confirmação. Nenhum push dispara chamada paga.
- Saída de prévias ainda é artefato temporário do GitHub Actions (30 dias). Não escreve na pasta de aprovadas. O teste de retomada entre runs reais e geração/auditoria com API segue pendente. Limite de três tentativas por página; timeout do workflow pode interromper a escala e exigir retomada.
- Executar `node --test scripts/motor_ilustracao/executor.test.mjs`. A checagem da credencial permanece sem custo e não revela seu valor.
