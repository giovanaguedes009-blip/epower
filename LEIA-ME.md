# Site E-Power Mobilidade Elétrica

Site estático (HTML, CSS e JavaScript). Não precisa instalar nada.
Para testar no computador, dê dois cliques no `index.html`.

## Como testar no computador (sem npm)
Este site **não usa npm**: não tem nada para instalar. Basta:
- dar dois cliques no `index.html`; ou
- no VS Code, instalar a extensão **Live Server**, clicar com o botão direito no `index.html` e escolher **Open with Live Server** (a página atualiza sozinha ao salvar).

## O que cada arquivo faz
| Arquivo | Para que serve |
|---|---|
| `produtos.js` | **Lista de produtos**: preços, dados técnicos, diferenciais |
| `config.js` | **WhatsApp** e Instagram da loja |
| `imagens/` | Fotos dos produtos e a logo |
| `style.css` | Visual. As **cores** do site ficam no começo do arquivo, no bloco `:root` |
| `index.html`, `app.js` | Estrutura e funcionamento (normalmente você não mexe) |

## Como alterar
- **Mudar um preço:** abra `produtos.js`, ache o modelo e troque o número em `preco` (sem pontos: `7500`).
- **Preço a consultar:** use `"preco": null`.
- **Adicionar um produto:** copie uma linha inteira (de `{` até `}`), cole abaixo, mude os dados, coloque a foto na pasta `imagens` e escreva o nome do arquivo em `foto`. Mantenha a vírgula no fim de cada linha, menos na última.
- **Remover um produto:** apague a linha dele.
- **Ativar o WhatsApp:** em `config.js`, preencha `whatsapp` com código do país + DDD + número, só números (ex.: `"5591999999999"`).
- **Fotos:** de preferência com fundo transparente (PNG ou WebP), com até uns 600 px de largura.

## Como publicar no GitHub Pages (grátis)
1. Crie uma conta em github.com e clique em **New repository**. Dê um nome, como `catalogo-epower`, deixe **Public** e crie.
2. Clique em **uploading an existing file** e arraste **o conteúdo** desta pasta (index.html, a pasta imagens etc.). Clique em **Commit changes**.
3. Vá em **Settings > Pages**. Em **Branch**, escolha `main` e a pasta `/ (root)`, e salve.
4. Em 1 a 2 minutos o site abre em `https://SEU-USUARIO.github.io/catalogo-epower/`.

**Para atualizar depois:** entre no repositório, clique no arquivo (por exemplo `produtos.js`), no ícone de lápis, edite e clique em **Commit changes**. O site atualiza sozinho em instantes.
