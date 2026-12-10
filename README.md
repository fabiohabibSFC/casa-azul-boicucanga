# Casa Azul em Boiçucanga — site

Página única, em português, para divulgar a casa de temporada da Rua Guilherme dos Santos, 1744, na Praia de Boiçucanga (São Sebastião/SP). Sem framework, sem dependências: HTML, CSS e JavaScript puros, servidos como arquivos estáticos.

## Estrutura

O `index.html` traz todas as seções na ordem do anúncio — abertura com a fachada azul, a casa, galeria com 19 fotos, comodidades, quartos, preços, regras, localização com mapa, praia e cachoeira, e contato. Os estilos ficam em `assets/css/styles.css`, com o sistema visual declarado no topo do arquivo (azul da fachada, areia, verde da mata e sol; Fraunces nos títulos e Manrope no texto). O comportamento de menu, galeria ampliada e revelação de seções está em `assets/js/main.js`.

As fotos estão em `assets/img/full` (até 1800 px) e `assets/img/thumb` (até 900 px), convertidas para WebP a partir da seleção tratada do anúncio. A imagem de compartilhamento (1200x630) é `assets/img/og-casa-azul.jpg` e o favicon é `assets/img/icone-casa-azul.png`.

## Conteúdo que precisa de atenção

O site repete as condições do anúncio: R$ 775 a diária (R$ 837 no fim de semana), 10% de desconto semanal, 34% mensal, mínimo de 2 noites, casa ocupada até 12/12 e livre a partir de 13/12, check-in às 15h e checkout às 11h. Não há Wi-Fi e o site diz isso de forma explícita. O contato é o WhatsApp +55 13 98100-3679, com links para o Airbnb e a OLX.

O endereço completo está publicado por decisão do proprietário. A página do Instagram ainda não entra no site porque a conta @casaazulboicucanga foi desativada pelo Meta e será recriada pelo celular.

## Fotos novas e tour por ambientes (dezembro de 2026)

O site foi refeito com o lote novo de fotos, tratadas para ficar ensolaradas por fora e fiéis por dentro, com a placa do carro borrada. As repetidas saíram: cada foto aparece uma vez só, e a galeria final ficou com 11 imagens, sem as paisagens que já abrem a seção Boiçucanga.

A seção "Tour pela casa" substitui o antigo "Por dentro". São seis ambientes — chegada, varanda, sala, cozinha, banheiros e quintal — com 15 fotos, setas, teclado, arrasto no celular e barra de progresso; os dados ficam no JSON `#tv-dados`, dentro do `index.html`. Fotos em pé ganham um fundo desfocado da própria imagem para não sobrar faixa preta. O gerador é `refazer-fotos-site.py`, o regravador das seções é `reconstruir-secoes.py`, ambos fora do repositório, em `/home/ubuntu/saida/scripts`.

Fotos da praia e da vista aérea são do Wikimedia Commons, com crédito na página; a cachoeira e o pôr do sol agora são do acervo da casa. Um tour 360 de verdade depende de panoramas equirretangulares feitos no celular; quando chegarem, entram no mesmo palco.

## Agenda

A seção de agenda lê `assets/data/calendario.json`, desenha três meses e deixa o visitante marcar entrada e saída; o botão do Airbnb já sai com `check_in` e `check_out` na URL. Para atualizar, o caminho é: colar o link iCal do Airbnb em `assets/data/fontes.json`, registrar reservas fechadas por fora em `assets/data/bloqueios-olx.json` e rodar `python3 tools/atualizar-calendario.py`. O script soma as duas fontes, une períodos vizinhos e regrava o JSON; publicar o site depois disso deixa a agenda no ar atualizada.

O iCal do Airbnb se atualiza sozinho quando entra reserva na plataforma, então basta repetir o comando e publicar. A OLX não tem calendário nem exportação, por isso as datas fechadas por lá entram à mão no arquivo de bloqueios.

## Desenvolvimento

O servidor local é `python3 -m http.server 3000 --bind 0.0.0.0`. A publicação usa saída estática com o diretório do projeto como raiz.

## Relatório de avaliação (dezembro de 2026)

A avaliação de experiência, acessibilidade, desempenho e SEO está em `docs/relatorio-avaliacao-dez-2026.pdf`, com a versão editável em `docs/relatorio-avaliacao-dez-2026.md` e as medições brutas em `docs/medicoes-dez-2026.json`.

Resumo: em banda larga o site carrega em 1,7 s e a maior imagem aparece em 0,88 s, sem erro de JavaScript e sem estouro horizontal de 320 a 1920 px. Ficaram pendentes, aguardando aprovação: a capa em telas de até 720 px de altura (375×667), o peso das fotos (LCP de 4,66 s em 4G lento), o contraste de três textos dourados, a ordem dos títulos e a tag canonical.

Observação: a página inicial hoje não mostra preços, datas nem mínimo de noites — essas informações ficam no diálogo de reserva, e o texto da seção de agenda acima descreve a versão anterior do site.
