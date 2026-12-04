# Piloto 06B — calibração dos limites de produção
Data: 2026-12-04. Estado: teste parcial, proposta operacional; imagem não aprovada. Complementa os registros anteriores; não modifica roteiro, manifesto ou artes aprovadas.

## Evidências
- Roteiro editorial vigente, blob 19c32136ebcfad5ff52a1a06af72246f84c5e790, seção 06B: 12 falas, Mago/Anão alternados.
- Nova geração: o_mundo_das_duas_luas_terras_de_cinza.png, PNG 1024 × 1536, 3600419 bytes, SHA-256 9d8c0e9549890624931a1b5fa0c1e3f8f6bbfe06607b8b2059f422535bc5bbd9. Integridade e hash verificados localmente. Não publicado no GitHub.
- Referência efetivamente inspecionada: 06A v02 aprovada, SHA-256 1a30d2a38f3f050d06ab24676ba4899ae7ab202e1764206db4c116c5e3cbf81e; prévia histórica 06B. Seis PNGs históricos do GitHub não inspecionados nesta rodada.
- CHECK visual assistido: falas 1–12 correspondem literalmente ao roteiro, locutores 1–12 corretos, ordem correta, seis quadros, vertical, floresta devastada e árvores arrancadas, cavalos com pelagens correspondentes, sem magia ativa ou revelações antecipadas visíveis. Equipamento completo não certificável: espada e bracelete do mago e segundo machado do anão não claramente identificáveis em todos os enquadramentos; não inferir ausência.
- Desvios de identidade: tipografia sem serifa em vez da serifada itálica, organização do cabeçalho alterada, capuz do mago abaixado; planos repetidos ainda presentes. Não constituem automaticamente violações canônicas. Validação artística humana pendente.
- Conferência de texto e locutores realizada por inspeção visual do assistente, não por um auditor automatizado independente. Arquivo não homologado ponta a ponta.

## Bounds v0.1 — proposta para teste
Lower bound = qualidade mínima e elementos obrigatórios. Upper bound = liberdade máxima de variação artística tolerável. Não são probabilidades nem controles nativos do gerador.
- Texto/locutor: 100% literal, ordem e atribuição corretas; tolerância zero a erro, falta, adição ou inversão.
- Identidade: rostos, barba, cabelos, figurinos, equipamento e pelagens ancorados em referências aprovadas; variar expressão, pose, ângulo, luz e sujeira coerente; não redesenhar personagens. Capuz levantado como padrão de referência, exceções justificadas pela cena.
- Editorial: uma página vertical, ID exato, tipografia serifada itálica e hierarquia dos pergaminhos da referência como padrão; variar leiaute dentro da legibilidade. Meta proposta 2:3 para novas artes, sem redimensionar ou recortar originais aprovados; seis a oito quadros como ponto de partida, não regra rígida.
- Continuidade: zero magia ativa, fera antes da 12, fragmento antes da 17, estrutura antes da 19, interior da nave neste capítulo; observar ações da revisão editorial vigente.
- Layout: quadro panorâmico principal; outros planos variados; organizar locutores pela ordem de leitura sem cruzar caudas. Separar texto em camada controlada se necessário.
- Arquivo: PNG íntegro, ID/versão e hash, preservação de originais; publicação somente após aprovação expressa e verificação de retorno.

## Próximo teste e critério de escala
1. Repetir geração nova 06B com referências acessíveis e limites refinados; comparar com esta tentativa. Validar robustez em 07A/07B e uma página de ação antes de autorizar escala.
2. Implementar testes reproduzíveis de texto, ordem, dimensões, ID, hash, conservação de aprovadas; auditor visual separado para locutores, arte e continuidade; reportar incerteza como pendência.
3. Proposta: máximo de três tentativas por página em cada lote; bloquear e registrar erro persistente. Calibrar com exemplos positivos e negativos conhecidos, incluindo inversão de locutores e erro tipográfico da 06B histórica.
4. Automatizar fila, checkpoints, armazenamento e retomada; apresentar lotes de prévias conferidas para aprovação humana explícita. Não confundir aprovação técnica com aprovação editorial.
5. Bloqueios atuais: acesso binário às seis referências, publicação/verificação de retorno, integração do gerador e auditor ao executor persistente. A produção autônoma das 19 artes pendentes não foi demonstrada.

Nenhuma mudança canônica. Nenhuma arte aprovada alterada. A 06A v02 continua aprovada, pendente de transferência binária.