# Direção de voz e interpretação — Mundo das Duas Luas
**Capítulo III — Os Rastros da Queda · Proposta editorial v0.1 · 04/12/2026**

**Objetivo:** permitir gerar áudio em português brasileiro usando Gemini ou outro serviço de síntese de voz, mantendo personagens reconhecíveis sem depender de nomes de falante lidos em voz alta. Este documento complementa `docs/especificacao_tecnica_vozes_revista_III_2026-10-28.md`, que já prevê separar narração, anão, mago, SFX e silêncio. Não substitui o roteiro aprovado nem atesta que áudio tenha sido gerado ou testado.

## Regra central
**O texto canônico é imutável até aprovação do autor.** Alterar somente interpretações, pausas, ênfases e eventual narração suplementar em arquivo separado. Nenhuma voz deve antecipar a natureza da estrutura, o destino do eclipse ou a identidade de qualquer habitante da nave. Evitar caricaturas e manter compreensão para criança e adulto.

## Elenco sonoro (características-alvo, não elenco ou vozes técnicas já homologadas)

### Narrador
- Voz adulta **média-grave**, clara, calorosa, de tom cinematográfico; **português brasileiro neutro**, sem sotaque exagerado.
- Dicção límpida, ritmo **moderado**, respiração natural, suspense contido. Não soar como locutor de propaganda nem documentário escolar.
- Explicar o mundo com imagens verbais curtas; **não repetir os desenhos nem explicar o que a cena revela sozinha**. Acelerar discretamente em ação, desacelerar em descobertas. Pausa pequena antes de uma bifurcação.
- Se a narração não consta no roteiro aprovado, marcar **PROPOSTA DE NARRAÇÃO** até autorização; usar idealmente uma ou duas frases em momentos estratégicos, não uma caixa longa por página.

### Anão guerreiro
- Voz **grave, rouca leve, encorpada**, presença física, humor seco; energia impulsiva sem gritar em todas as frases.
- Ritmo **mais rápido e contundente** que o narrador; palavras curtas e firmes, resmungos marcantes; pausa antes de ironias.
- Emoção: cético, protetor, obstinado; quando teme pela vida de alguém, deixa aparecer preocupação real sob a bravata.
- **Não usar imitação caricata** de personagem famoso nem sotaque escocês obrigatório; manter PT-BR consistente. Sem poderes ou ressonância sobrenatural depois do eclipse.

### Mago de 2389
- Voz adulta **média, aveludada/levemente grave**, timbre mais limpo que o anão; inteligente, analítico e curioso.
- Ritmo **medido, articulado**, com micro-pausas de observação, ironia elegante e hesitação quando encontra algo que não entende.
- Emoção: começo observador e defensivo; evolui para respeito genuíno pelo companheiro, sem virar superior ou arrogante.
- Expressar contraste com o anão por **cadência, timbre e escolha de ênfase**, não por mudar o diálogo aprovado. Não soar robótico: sua tecnologia falhou, mas ele continua humanoide e emotivo.

### Terceiro protagonista (referência futura, não inserir no Capítulo III)
- **Terráqueo**: voz adulta natural, alerta, inteligente, exausta ao sair da criogenia; tom técnico mas humano. **Ainda não utilizar neste capítulo**.
- **IAs da nave**: individualização e timbres pendentes de aprovação; não criar vozes nem divulgar falas agora.

## Contrastes e dinâmica
- **Narrador** apresenta o mundo, mudanças de cena e escolhas; nunca explica um mistério antes da hora.
- **Anão** usa energia curta, direta e sarcástica; **mago** responde com clareza, observação e humor sutil.
- Evitar que ambos tenham voz idêntica, mas não trocar grave por agudo de maneira artificial.
- Preservar pausas dramáticas depois de descobertas, riscos e confidências, sobretudo quando a história deixa de ser cômica.

## Mapa dramático por trecho (não altera falas)
| Trecho | Voz principal | Direção emocional |
|---|---|---|
| 01–05 | Narrador breve + dupla | jornada, atrito divertido, primeiros rastros; perder a magia é fato doloroso |
| 06A–10A | Anão + mago | vento frio, gelo, urgência, resgate e alívio; maior intensidade nas páginas 08A–09A |
| 06B–10B | Dupla | cautela, árvores arrasadas, desconfiança e descoberta crescente |
| 11 | Narração breve | silêncio e expectativa; segurar a pausa antes do surgimento da fera |
| 12–13 | Dupla | perigo, comandos rápidos e respiração tensa |
| 14A / 14B | Dupla | **dois tons táticos para a mesma escolha dramática**; resistir ou desviar, sem antecipar qual o jogador selecionou |
| 15–16 | Dupla | compaixão pela fera, baixa da adrenalina, surgimento de confiança |
| 17–18 | Dupla | fascínio e inquietação com vestígios e aproximação |
| 19–20 | Dupla + narrador contido | assombro, silêncios, reverberação metálica e suspense; **não dizer “nave espacial”** |

## Pausas, efeitos e mixagem
- Usar pontuação e direção de interpretação para pausas; números são **referências de edição**, não parâmetros suportados universalmente: pausa curta ~0,3–0,5 s; suspense ~0,8–1,2 s; pausa de virada de página ~1,0 s.
- SFX são **trilha separada**, não devem ser lidos como “efeito sonoro”. No Capítulo III a página 20 contém três batidas `CLANG!`: impacto metálico seco, ressonância grave, deixando espaço para reação dos personagens.
- Priorizar compreensão das falas; música/ambiente sempre mais baixos e nunca encobrindo voz. Não exagerar ressonância, reverb ou ecos.
- Segmento individual por fala ou agrupamento editorial curto, com ID estável, facilitando reteste e substituição sem regravar o capítulo inteiro.
- Nunca ler as etiquetas “Anão”, “Mago”, “Narrador”, “SFX” como parte do diálogo.

## Exemplo de estrutura para envio ao Gemini (adaptar à interface/API realmente disponível)
```text
IDIOMA: português brasileiro.
ESTILO: audiodrama cinematográfico familiar, interpretação natural.
VOZ NARRADOR: médio-grave, cálida, ritmo moderado, suspense contido.
VOZ ANÃO: grave, levemente rouca, frases curtas e humor seco.
VOZ MAGO: médio-grave limpo, elegante e investigativo.
REGRAS: não mudar palavras, não ler rótulos de personagem, não incluir falas novas.
FORMATO DE SAÍDA DESEJADO: segmentos por fala identificados por ID; se não houver múltiplas vozes, produzir separadamente.

[P20-F01 | ANÃO | desconforto, baixo e enfático]
Não gosto disso.

[P20-F02 | MAGO | resposta seca, ironia leve]
Imagino que não.
```
**Nota:** o bloco é um briefing para geração, **não** garantia de que qualquer versão do Gemini aceite essas chaves. A escolha de vozes e controles específicos precisa de teste real.

## Modelo de dados para segmentação
```json
{
  "page_id": "20",
  "segment_id": "P20-F01",
  "speaker": "anao",
  "text": "Não gosto disso.",
  "emotion": "desconforto contido",
  "intensity": "moderada",
  "pause_after_ms": 350,
  "status_text": "aprovado",
  "status_audio": "pendente",
  "audio_file": null
}
```
Narrador adicional terá IDs `Pxx-Nxx` e `status_text: proposta` até aprovação. Efeitos terão `Pxx-SFXxx`. O JSON acima é **exemplo**, não o manifesto de todas as falas.

## Gate de qualidade de voz — PDCA
**P:** extrair falas originais, associar locutor, emoção, momento e duração desejada; testar três amostras (narrador, anão, mago).
**D:** gerar arquivos de áudio com identificadores estáveis; guardar parâmetros e versão da voz.
**C:** conferir texto **palavra por palavra**, atribuição correta, pronúncia, clareza, diferenciação, pausas, timing do SFX, volume e áudio no iPhone; documentar defeitos.
**A:** refazer apenas os segmentos defeituosos, comparar com referência, pedir aprovação humana da voz e registrar presets autorizados.

**Critérios para publicar:** nenhuma fala faltando, trocada ou inventada; distinção audível entre os três locutores; áudio integral sem cortes; efeitos fora da locução; narrações novas expressamente aprovadas; vínculo com imagem e página correta.

## Pendências para validação do autor
1. Escolher amostras reais dos três timbres; as características acima são propostas, não vozes já aprovadas.
2. Aprovar onde incluir narração adicional curta, sem ultrapassar 20 páginas por percurso.
3. Confirmar sotaque/regionalismo desejado ou manter PT-BR neutro.
4. Verificar suporte real de múltiplos locutores, parâmetros e formatos na modalidade de Gemini selecionada. Caso não suporte, gerar vozes isoladamente e mixar.
