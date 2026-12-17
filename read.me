# Pátio 27 — site de espaço para eventos

Site estático de apresentação de um espaço de eventos (salões, jardins, buffet). Todo o conteúdo é **demonstrativo e fictício**: textos, números, preços e o telefone de WhatsApp devem ser substituídos pelos dados reais.

Não usa framework nem etapa de build: é HTML, CSS e JavaScript puros.

## Como abrir

- **Mais simples:** dê dois cliques em `index.html`. Funciona direto no navegador, sem servidor.
- **Com servidor local** (opcional): na pasta do projeto, rode `python3 -m http.server 8000` e abra `http://localhost:8000`.

O site carrega as fontes (Google Fonts) e as fotos de exemplo (Unsplash) pela internet. Sem conexão ele continua funcionando, com fontes padrão e sem as imagens.

## Estrutura de arquivos

```
index.html              Página única, com todas as seções
css/
  style.css             Estilo base: cores, layout, componentes
  fx.css                Camada de animações (carrega depois do style.css)
js/
  data.js               TODOS os textos, números, fotos e o WhatsApp
  render.js             Monta cards, cardápio e galeria a partir do data.js
  features.js           Tabela de pacotes, formulários, filtros, lightbox
  mount.js              Simulador "Monte o seu ambiente" (SVG)
  parallax.js           Parallax do hero com o mouse
  nav.js                Menu mobile
  fx.js                 Animações: scrollytelling, texto cinético, líquido, Lottie
  lottie-data.js        Animações Lottie (ícones, brilho, confete) em JSON
  lib/
    lottie_light.min.js Biblioteca lottie-web 5.12.2 (copiada para uso offline)
```

Ordem de carregamento dos scripts (no fim do `index.html`): `data` → `parallax` → `render` → `features` → `mount` → `nav` → `lottie_light` → `lottie-data` → `fx`. Mantenha essa ordem: o `fx.js` precisa que o conteúdo já tenha sido montado.

## Seções da página

| Âncora | Conteúdo |
| --- | --- |
| `#hero` | Abertura com camadas em parallax e título |
| (faixa) | Marquee de palavras que acelera com a rolagem |
| `#abertura` | Frase que acende palavra por palavra |
| `#experiencias` | Cards dos tipos de evento |
| `#espaco` | Cards com os números do espaço |
| `#gastronomia` | Cardápio |
| `#historia` | Scrollytelling "Uma noite inteira, um só endereço" |
| `#galeria` | Galeria com filtros e lightbox |
| `#montagem` | Simulador de montagem do ambiente |
| `#pacotes` | Comparador de pacotes |
| `#contato` | Formulários de orçamento, assistente e visita |

## O que editar (e onde)

### Textos, números e WhatsApp — `js/data.js`

- `whatsapp`: número no formato internacional, só dígitos (ex.: `"5571999999999"`). Hoje está fictício.
- `experiencias`, `espaco`, `gastronomia`: listas de `[título, descrição]`.
- `pacotes`: colunas e linhas da tabela comparativa.
- `tipos`: opções do campo "Tipo de evento" nos formulários.
- `galeria`: lista de `[categoria, formato]`. O formato pode ser `"tall"` (alta), `"wide"` (larga) ou vazio (quadrada). Os nomes das categorias são os usados pelos botões de filtro, então mantenha-os iguais.
- `experienciaFotos` e `galeriaFotos` (últimas linhas): as fotos de cada lista, na mesma ordem dos itens.

### Fotos

Hoje cada foto é um ID do Unsplash. Para usar imagens suas:

1. Coloque os arquivos numa pasta, por exemplo `img/`.
2. Em `js/render.js`, linha 2, troque a função `photo` por `const photo = id => id;`.
3. Em `js/data.js`, troque os IDs pelos caminhos (`'img/galeria1.jpg'`...). Faça isso nas **duas** listas (`experienciaFotos` e `galeriaFotos`), senão a que ficou com ID deixa de carregar.

As 4 fotos da seção "Uma noite inteira" ficam direto no `index.html`, nas tags `<img>` dentro de `.story__media`.

### Cores e fontes — `css/style.css`

As variáveis ficam no `:root` no topo do arquivo: `--bg` (fundo), `--text`, `--copper` (cor de destaque, hoje verde), `--sage` (cor secundária, hoje amarelo claro), `--surface` (seções alternadas), `--serif` e `--sans`. As animações em `fx.css` usam essas mesmas variáveis, então mudar aqui muda tudo.

### Textos da seção "Uma noite inteira" — `index.html`

Procure por `id="historia"`. Cada capítulo é um `<article class="chap">` com horário, título e descrição. São textos ilustrativos.

## Animações (`css/fx.css` + `js/fx.js`)

| Família | O que faz |
| --- | --- |
| **Scrollytelling** | Seção fixa `#historia` com 4 capítulos, fotos que abrem em círculo e relógio; parallax do hero; barra de progresso; entradas em cascata |
| **Texto cinético** | Títulos entram letra por letra; letras do hero reagem ao cursor; faixa que acelera e inclina com a rolagem; frase que acende com o scroll; contagem de números |
| **Lottie** | 15 ícones nos cards e capítulos, brilhos no hero e confete ao enviar formulários |
| **Líquido** | Tela de abertura com o logo enchendo; botões e filtros que enchem no hover; ondas entre seções; texto "PÁTIO 27" que enche com a história; botão de topo e trilho do slider preenchidos |

### Trocar ou criar animações Lottie

As animações ficam em `js/lottie-data.js` como `window.FX_LOTTIE`, com três grupos: `icons`, `sparkle` e `confetti`. Para substituir uma, cole no lugar o JSON de qualquer arquivo `.json` do LottieFiles. Os ícones dos cards são escolhidos pelas listas `EXP_ICONS` e `ESP_ICONS` no `js/fx.js`.

### Ajustes rápidos

- **Duração da tela de abertura:** constante `MIN` no final do `js/fx.js` (hoje 1700 ms).
- **Altura do scrollytelling:** `.story { height: 430vh }` no `fx.css`. Maior = rolagem mais lenta.
- **Horários da história:** no `updateStory()` do `fx.js`, `17 + p * 6.5` significa começar às 17h e avançar 6,5 horas.
- **Desligar uma animação:** cada bloco do `fx.js` é independente e numerado; comente a chamada correspondente.

## Acessibilidade e desempenho

- Com **"reduzir movimento"** ativado no sistema, a tela de abertura, as ondas, o texto cinético e os efeitos de líquido são desligados e o conteúdo aparece de uma vez.
- Títulos quebrados em letras mantêm o texto completo para leitores de tela (`aria-label`).
- Elementos decorativos (ondas, Lottie, marquee) são marcados como `aria-hidden`.
- Os efeitos de rolagem usam um único `requestAnimationFrame` e só rodam o que está visível.
- O menu mobile e o foco por teclado continuam funcionando (`nav.js`).

## Contato por WhatsApp

Os formulários e o simulador **não enviam dados a nenhum servidor**. Ao enviar, o site abre uma conversa no WhatsApp (`wa.me`) com a mensagem já preenchida, usando o número definido em `js/data.js`. Troque o número fictício antes de publicar.

## Antes de publicar

- [ ] Trocar o número de WhatsApp e o endereço fictício (`js/data.js` e rodapé do `index.html`)
- [ ] Substituir as fotos de exemplo por fotos reais do espaço
- [ ] Revisar todos os textos marcados como "demo" ou "ilustrativo"
- [ ] Preencher os valores reais na tabela de pacotes
- [ ] Remover os avisos de "projeto demonstrativo fictício" do hero
- [ ] Testar no celular e com a opção "reduzir movimento" ativada

## Créditos

- [lottie-web](https://github.com/airbnb/lottie-web) 5.12.2 (licença MIT), incluído em `js/lib/`.
- Fontes [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) e [Manrope](https://fonts.google.com/specimen/Manrope), via Google Fonts.
- Fotos de exemplo do [Unsplash](https://unsplash.com), apenas como marcadores.
