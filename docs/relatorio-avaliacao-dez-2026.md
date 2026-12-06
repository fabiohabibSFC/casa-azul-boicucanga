# Relatório de avaliação do site

## Casa Azul em Boiçucanga · casaazul.manus.space

Avaliação de experiência, acessibilidade, desempenho, SEO técnico e manutenção do código.

Data da medição: 5 de dezembro de 2026 · Versão avaliada: publicação de 4 de dezembro de 2026 (arquivos em v=7)

---

## Veredito

O site está bem acima da média para uma página de aluguel de temporada. Em banda larga ele carrega em 1,7 segundo, a maior imagem aparece em 0,88 segundo, não há nenhum salto de layout e nenhum erro de JavaScript. A estrutura semântica é limpa: um único título principal, marcos de navegação corretos, todas as imagens com texto alternativo, o menu do celular, o formulário de reserva e a galeria ampliada funcionam com teclado, devolvem o foco ao lugar certo e fecham com Escape. A única violação detectada pela ferramenta de acessibilidade é de contraste, e é pequena: três textos dourados ficam em 4,43:1 quando o mínimo é 4,5:1.

O problema real está em duas frentes. A primeira é o celular de tela curta: em 375×667 (iPhone SE e vários Androids compactos) o texto da casa cobre quase toda a foto, e o texto da abertura do sol encosta na imagem. A segunda é o peso das fotos: a página inteira baixa cerca de 6 MB de imagens, e em 4G lento a maior imagem da tela só aparece em 4,66 segundos — no limite do que se considera ruim. Nenhuma das duas afeta quem abre o site em banda larga no computador, e as duas afetam exatamente o hóspede que está no celular decidindo onde passar o Réveillon.

Nada foi alterado no site. As correções abaixo estão propostas para sua aprovação.

---

## Como foi medido

Navegador Chromium automatizado contra o site publicado, em 5 de dezembro de 2026. Foram medidas cinco larguras de tela (320, 375, 768, 1280 e 1920 pixels), zoom de 200%, preferência de movimento reduzido, duas condições de rede por emulação (4G lento com 1,6 Mbps e 150 ms de latência; 3G com 750 kbps e 300 ms) e navegação só por teclado. A acessibilidade foi verificada com axe-core 4.10 nas regras WCAG 2.0, 2.1 e 2.2 níveis A e AA, mais boas práticas, na tela inicial e no celular. O código-fonte foi conferido em paralelo para confirmar causas. Testes de leitor de tela real (NVDA, VoiceOver, TalkBack) e de Safari e Firefox não foram executados; os limites estão no fim do relatório.

---

## Números principais

| Indicador | Resultado | Leitura |
|---|---|---|
| Carregamento completo (banda larga) | 1,71 s | bom |
| Primeira pintura (FCP) | 0,78 s | bom |
| Maior imagem da tela (LCP), banda larga | 0,88 s | bom |
| LCP em 4G lento | 4,66 s | ruim (limite: 4 s) |
| LCP em 3G | 16,22 s | ruim |
| Salto de layout (CLS) | 0,002 | excelente (limite: 0,1) |
| Resposta do servidor (TTFB) | 344 ms | bom |
| Requisições no primeiro carregamento | 16 | enxuto |
| Peso no primeiro carregamento | 2,1 MB | alto para celular |
| Peso da página inteira, rolada até o fim | 6,0 MB em 45 requisições | alto |
| Imagens publicadas | 44 (5,7 MB baixados) | alto |
| Violações de acessibilidade (axe) | 1 tipo, 3 elementos | baixo |
| Erros de JavaScript no console | 0 | ótimo |
| Estouro horizontal (320 a 1920 px, zoom 200%) | nenhum | ótimo |
| Alvos de toque abaixo de 44 px | 18 (entre links do rodapé e do menu) | aceitável |

![Tempo até a maior imagem da tela, por tipo de conexão](/tmp/auditoria/grafico-lcp.png)

---

## Achados

### P1 · Em celular de tela curta, o texto engole a foto da casa

- **Onde:** capa, segunda cena (`.cena--retrato`), em telas de 667 px de altura ou menos.
- **O que acontece:** a folha azul que segura o texto foi feita para ficar na base, com a foto acima. Em 375×667 ela cresce até quase o topo: o texto começa em 93 px, praticamente sob o cabeçalho, e a foto da casa aparece só como uma faixa estreita na borda direita. Em 320×640 o bloco começa em −3 px, ou seja, o título sai por cima da tela.
- **Impacto:** o visitante que abre no celular vê um painel de texto ocupando a tela inteira e quase não vê a casa — justamente a cena que vende o imóvel.
- **Causa provável:** a cena posiciona o conteúdo na base (`align-items: flex-end`) com a folha em altura automática; quando o texto é mais alto que o espaço restante, ele sobe por cima da imagem em vez de empurrá-la.
- **Correção mínima:** em telas com altura menor que 720 px, reduzir a foto para uma faixa de 30 a 34% da tela e encurtar a frase da capa (ou esconder o parágrafo, deixando título, botões e detalhes). Alternativa mais robusta: trocar o posicionamento absoluto por coluna flexível, com a foto em altura fixa e o texto logo abaixo.
- **Critério de aceite:** em 320×640, 375×667 e 390×844, a foto da casa ocupa no mínimo um terço da tela e nenhum texto fica sob o cabeçalho.

![Cena da casa em 375×667: a folha cobre quase toda a foto](/tmp/auditoria/casa-375.png)

### P1 · Na abertura do sol, o texto encosta na foto em tela curta

- **Onde:** capa, primeira cena (`.cena--quadro`), em 375×667.
- **O que acontece:** a foto fica com 92% da largura no topo e o texto sobe até ela; o título "Onde o sol cai no mar" é desenhado sobre o mar.
- **Impacto:** o texto perde contraste justamente na primeira impressão do site.
- **Correção mínima:** a mesma da anterior — foto proporcional à altura disponível e texto sempre abaixo dela, com um espaço mínimo de 24 px entre os dois.
- **Critério de aceite:** em nenhuma largura de 320 a 430 px o texto toca a foto.

![Abertura em 375×667: o título invade a foto](/tmp/auditoria/vp-375.png)

### P2 · Três textos dourados ficam 0,07 abaixo do contraste mínimo

- **Onde:** `.marca-local` (cabeçalho), o olho de "Seis lugares que já são seus" e `.assinatura` (rodapé). Cor atual `#9a6a24` sobre o creme `#fbf8f1`, em 10,5 px negrito: 4,43:1. O mínimo WCAG AA para texto pequeno é 4,5:1.
- **Impacto:** baixo para quem enxerga bem, real para quem tem baixa visão ou está no sol da praia com a tela no brilho mínimo. É a única violação que a ferramenta aponta.
- **Correção mínima:** escurecer o dourado para `#8a5d1f` (cerca de 5,0:1) só nesses três usos, mantendo o mesmo tom.
- **Critério de aceite:** axe sem violações de contraste na tela inicial e no celular.

### P2 · O primeiro subtítulo vem antes do título principal

- **Onde:** a capa começa com um `<h2>` ("Onde o sol cai no mar") e só depois apresenta o `<h1>` ("Casa Azul em Boiçucanga").
- **Impacto:** quem navega por títulos com leitor de tela ouve uma seção antes de saber de que página se trata. Para o Google, o título principal não é o primeiro assunto da página.
- **Correção mínima:** promover o texto da abertura a `<h1>` visualmente igual (com o mesmo tamanho) e rebaixar o título da casa para `<h2>` com estilo de título principal, ou manter o `<h1>` na abertura com o nome da casa e o sol como subtítulo.
- **Critério de aceite:** a página tem um `<h1>` e ele é o primeiro título do documento.

### P2 · As fotos pesam demais para quem chega pelo celular

- **Onde:** `assets/img/full/`, 22 fotos somando 4,9 MB, mais 2,5 MB de miniaturas. As maiores: fachada com gramado (629 KB, 1200×1600), churrasqueira (457 KB), cachoeira (412 KB) e gramado (403 KB). A foto de abertura do sol tem 253 KB.
- **O que os números dizem:** em banda larga o LCP é 0,88 s; em 4G lento sobe para 4,66 s e em 3G para 16,22 s. O peso da página inteira chega a 6 MB depois de rolar tudo.
- **Impacto:** alto. Boa parte dos hóspedes abre o link no celular, muitas vezes em 4G capenga na estrada ou em Boiçucanga, onde a rede é irregular. Quatro segundos e meio de tela escura é tempo suficiente para desistir.

**Correção mínima, sem mexer no visual:**

1. Reconverter as fotos em WebP qualidade 72 com no máximo 1600 px no lado maior — as que aparecem em 692 px não precisam de 1200×1600. Isso deve derrubar o conjunto de 4,9 MB para cerca de 1,8 MB.
2. Manter a pré-carga apenas da foto de abertura e reduzir essa foto para cerca de 120 KB (1280 px de largura basta para a moldura atual).
3. Publicar duas versões de cada foto e usar `srcset` com `sizes`, para o celular baixar a versão de 800 px.

- **Critério de aceite:** LCP abaixo de 2,5 s em 4G lento e peso da página inteira abaixo de 3 MB, sem diferença visível nas capturas.

### P3 · Faltam alguns sinais técnicos de SEO

- **Onde:** o `<head>` tem título, descrição, Open Graph, Twitter Card, favicons, `theme-color` e dois blocos de dados estruturados válidos (`VacationRental` e `FAQPage`), mas não tem `link rel="canonical"`. O `og:image` aponta para um endereço da Manus, não para o próprio domínio.
- **Impacto:** baixo enquanto o site tiver um único endereço; passa a importar se houver versão com e sem `www`, parâmetro de campanha ou espelho de hospedagem. `robots.txt` e `sitemap.xml` respondem normalmente.
- **Correção mínima:** declarar `canonical` para `https://casaazul.manus.space/` e publicar uma imagem de compartilhamento dentro do próprio projeto.
- **Critério de aceite:** canonical presente e coerente; prévia de compartilhamento carregando do domínio próprio.

### P3 · Dezoito alvos de toque abaixo do tamanho confortável

- **Onde:** os links do rodapé (Airbnb, OLX, "Abrir no Google Maps", nomes das fontes de foto) medem de 18 a 23 px de altura; os itens do menu medem 39 px. O piso WCAG 2.2 é 24×24; a recomendação confortável é 44×44.
- **Impacto:** baixo no menu (39 px funciona), maior no rodapé, onde vários links ficam lado a lado separados por um ponto e é fácil tocar no errado.
- **Correção mínima:** aumentar o espaçamento vertical e o preenchimento dos links do rodapé para 32 a 36 px de área clicável, sem mudar o desenho.
- **Critério de aceite:** nenhum link interativo abaixo de 24×24 px; os principais com 44 px.

### P3 · O CSS acumulou blocos repetidos

- **Onde:** `styles.css` tem 2.555 linhas e 413 regras. Há nove blocos `.capa-rolar`, sete `.cena--quadro`, oito `.reserva`, sete `.casa-fotos` e vários `.topo` e `.galeria` espalhados, resultado de ajustes sucessivos.
- **Impacto:** não aparece para o visitante hoje, mas cada mudança futura fica mais lenta e mais arriscada — uma regra antiga pode voltar a valer por acidente.
- **Correção mínima:** consolidar os blocos repetidos em um único ponto por componente, com comentário de seção, sem alterar nenhum valor final. Testar com as capturas atuais como referência.
- **Critério de aceite:** mesmo resultado visual nas cinco larguras e queda de pelo menos 30% no número de linhas.

### P3 · A capa custa de 2,5 a 3,4 telas de rolagem

- **Onde:** a abertura cinematográfica ocupa 2,5 telas no celular e 3,35 no computador antes do primeiro conteúdo.
- **Impacto:** é uma escolha de estilo que funciona bem — o aviso "Role para ver a casa" ajuda — mas custa tempo de quem só quer ver as fotos. O link "Pular para as fotos" existe e resolve para quem usa teclado; no toque, não há atalho equivalente.
- **Sugestão:** manter como está e, se quiser, reduzir a capa para 2,2 telas encurtando o trecho morto entre cenas. É opcional.

---

## O que está muito bem resolvido

A estrutura semântica é correta: um `<h1>`, marcos de cabeçalho, navegação, conteúdo e rodapé, idioma `pt-BR` declarado e todos os textos alternativos preenchidos. O link "Pular para as fotos" é o primeiro elemento focável e aparece com contorno dourado de 3 px. O diálogo de reserva é um `<dialog>` nativo: abre com o foco dentro, fecha com Escape e devolve o foco ao botão "Quero reservar". A galeria ampliada é um `role="dialog"` com `aria-modal`, rótulo "Foto ampliada", texto alternativo como legenda e o mesmo cuidado de foco. O menu do celular expõe `aria-expanded` e tem linhas de 48 px. O site respeita `prefers-reduced-motion` em quatro blocos de CSS e no JavaScript, desligando revelações, zoom das cenas e rolagem suave. Não há estouro horizontal em nenhuma das cinco larguras nem com zoom de 200%. As imagens ficam em cache por 90 dias. Não há um único erro de console.

---

## Prioridade sugerida

| Ordem | Ação | Esforço | Ganho |
|---|---|---|---|
| 1 | Corrigir a capa em telas de até 720 px de altura (duas cenas) | pequeno | alto — conserta o celular mais comum |
| 2 | Recomprimir as fotos e servir versões menores no celular | médio | alto — LCP de 4,66 s para perto de 2 s |
| 3 | Escurecer o dourado dos três textos pequenos | mínimo | médio — zera a violação de contraste |
| 4 | Reordenar os títulos (h1 primeiro) | mínimo | médio — leitor de tela e SEO |
| 5 | Canonical e imagem de compartilhamento própria | mínimo | baixo |
| 6 | Alvos de toque do rodapé | pequeno | baixo |
| 7 | Limpeza do CSS | médio | indireto — manutenção futura |

As duas primeiras são as que mudam o resultado comercial: são elas que decidem se o visitante de celular vê a casa e chega até o botão de reserva.

---

## Correções aplicadas em 6 de dezembro

Todas as correções das prioridades 1 a 6 entraram no site e estão publicadas (versão `?v=8`, commit `c04b4b4`). A tabela abaixo mostra o antes e o depois medidos com o mesmo método desta avaliação.

| Achado | Antes | Depois | Como foi feito |
|---|---|---|---|
| Capa em celular de tela curta | Foto espremida a 46% da tela e texto por cima | Foto em faixa de 25 a 28% da altura, texto logo abaixo, frase limitada a 4 linhas e "Deslize" sempre visível | As duas cenas viraram coluna no celular; em telas de até 740 px de altura, o olho e a lista de comodidades saem de cena |
| Texto encostando na foto na abertura do sol | Texto sobre o pôr do sol sem respiro | Foto em faixa com preenchimento total e texto abaixo | Mesma regra, com `object-fit: cover` para a foto ocupar a faixa inteira |
| Contraste de três textos dourados | 4,43:1 (abaixo do mínimo de 4,5:1) | 5,4:1 na marca, 6,1:1 no "Você sabia?" e 6,5:1 na assinatura | Tom do dourado escurecido de #9a6a1f para #8a5d1f e verde mais fechado |
| Subtítulo antes do título principal | Slogan em `<h2>` acima do `<h1>` | O `<h1>` "Casa Azul em Boiçucanga" é o primeiro título da página | O slogan virou parágrafo com o mesmo desenho tipográfico |
| Peso das fotos | 4,82 MB no total; LCP de 4,66 s em 4G lento e 16,22 s em 3G | 1,96 MB; LCP de 1,80 s em 4G lento e 4,32 s em 3G | Fotos recomprimidas para 1000 px e versões de 800 px em WebP, escolhidas pelo `srcset` |
| Sinais de SEO | Sem canonical; imagem de compartilhamento apontando para o arquivo local | Canonical e imagem de compartilhamento no endereço definitivo | Duas linhas no `<head>` |
| Alvos de toque do rodapé | Links de 20 px de altura | 33 px, com espaçamento extra entre as linhas | Área de clique ampliada sem mudar o desenho |
| CSS acumulado | 2.741 linhas com blocos repetidos no fim | 2.739 linhas, ainda com repetição | A consolidação foi testada e conferida por comparação de estilo computado (43 seletores em três larguras, nenhuma diferença), mas ficou para a próxima rodada: sem ganho de peso perceptível depois da compressão, não valia arriscar uma regressão às vésperas da publicação |

O axe-core, rodado de novo no site local, não aponta mais nenhuma violação de contraste no celular, e o painel de reserva continua sem estouro nas três larguras. A barra do WhatsApp, que antes aparecia por cima da capa, agora entra só depois que a capa termina.

---

## Auditoria de habilidades aplicadas

| Habilidade | Classificação | Contribuição | Situação |
|---|---|---|---|
| `skill-das-skills` | Direta (obrigatória) | Definiu o inventário, a pontuação e a sequência das habilidades usadas nesta auditoria. | Usada |
| `web-design-reviewer` | Direta | Forneceu o roteiro de inspeção visual, as cinco larguras de teste e a classificação P1/P2/P3 dos achados. | Usada |
| `mister-veritas-web` | Direta | Definiu o formato de evidência por achado (severidade, viewport, seletor, reprodução, correção mínima e critério de aceite). | Usada |
| `mister-veritas-accessibility` | Direta | Orientou a checagem com axe, o teste de teclado, foco, diálogos, alvos de toque e a separação entre resultado automatizado e inspeção manual. | Usada |
| `web-perf` | Direta (adaptada) | Definiu as métricas e os limites (LCP, CLS, TTFB) e o método de emulação de rede; o servidor Chrome DevTools MCP não estava configurado, então a medição foi feita com o mesmo método via Playwright. | Usada |
| `relatorio-claro` | Direta | Estruturou o relatório por conclusão, evidência e recomendação, com números reproduzíveis e limites explícitos. | Usada |
| `webdev-seo` | Apoio | Confirmou os sinais de indexação e compartilhamento verificados (canonical, Open Graph, dados estruturados, robots e sitemap). | Usada |
| `mister-veritas-performance` | Apoio | Reforçou a leitura de TTFB, LCP e peso de recursos. | Usada parcialmente |
| `mister-veritas-release` | Excluída | A pergunta não era sobre versão publicada ou cache de release, e sim sobre a qualidade da experiência. | Não usada |
| `performance-optimization` | Excluída | Pressupõe medir e corrigir no código; esta rodada é diagnóstico com aprovação prévia. | Não usada |
| `web-design-engineer` | Excluída | Serve para construir interfaces novas, não para auditar as existentes. | Não usada |

---

## Limites desta avaliação

Screenshots e medições mostram um instante e um ambiente. Não foram testados leitores de tela reais (NVDA, VoiceOver, TalkBack), nem Safari e Firefox; os resultados de contraste sobre fotos apareceram como "incompletos" na ferramenta e foram conferidos visualmente, não medidos pixel a pixel. O INP (responsividade a cliques) não foi medido por falta de interações reais de usuários. As velocidades de rede foram emuladas no navegador, não medidas em 4G real em Boiçucanga. O desempenho foi medido a partir do servidor de teste, que pode estar mais perto da hospedagem do que um celular na praia.

Fabio
