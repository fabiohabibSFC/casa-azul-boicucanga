# Casa Azul em Boiçucanga — site

Página única, em português, para divulgar a casa de temporada da Rua Guilherme dos Santos, 1744, na Praia de Boiçucanga (São Sebastião/SP). Sem framework, sem dependências: HTML, CSS e JavaScript puros, servidos como arquivos estáticos.

## Estrutura

O `index.html` traz todas as seções na ordem do anúncio — abertura com a fachada azul, a casa, galeria com 19 fotos, comodidades, quartos, preços, regras, localização com mapa, praia e cachoeira, e contato. Os estilos ficam em `assets/css/styles.css`, com o sistema visual declarado no topo do arquivo (azul da fachada, areia, verde da mata e sol; Fraunces nos títulos e Manrope no texto). O comportamento de menu, galeria ampliada e revelação de seções está em `assets/js/main.js`.

As fotos estão em `assets/img/full` (até 1800 px) e `assets/img/thumb` (até 900 px), convertidas para WebP a partir da seleção tratada do anúncio. A imagem de compartilhamento (1200x630) é `assets/img/og-casa-azul.jpg` e o favicon é `assets/img/icone-casa-azul.png`.

## Conteúdo que precisa de atenção

O site repete as condições do anúncio: R$ 775 a diária (R$ 837 no fim de semana), 10% de desconto semanal, 34% mensal, mínimo de 2 noites, casa ocupada até 12/12 e livre a partir de 13/12, check-in às 15h e checkout às 11h. Não há Wi-Fi e o site diz isso de forma explícita. O contato é o WhatsApp +55 13 98100-3679, com links para o Airbnb e a OLX.

O endereço completo está publicado por decisão do proprietário. A página do Instagram ainda não entra no site porque a conta @casaazulboicucanga foi desativada pelo Meta e será recriada pelo celular.

## Agenda

A seção de agenda lê `assets/data/calendario.json`, desenha três meses e deixa o visitante marcar entrada e saída; o botão do Airbnb já sai com `check_in` e `check_out` na URL. Para atualizar, o caminho é: colar o link iCal do Airbnb em `assets/data/fontes.json`, registrar reservas fechadas por fora em `assets/data/bloqueios-olx.json` e rodar `python3 tools/atualizar-calendario.py`. O script soma as duas fontes, une períodos vizinhos e regrava o JSON; publicar o site depois disso deixa a agenda no ar atualizada.

O iCal do Airbnb se atualiza sozinho quando entra reserva na plataforma, então basta repetir o comando e publicar. A OLX não tem calendário nem exportação, por isso as datas fechadas por lá entram à mão no arquivo de bloqueios.

## Desenvolvimento

O servidor local é `python3 -m http.server 3000 --bind 0.0.0.0`. A publicação usa saída estática com o diretório do projeto como raiz.
