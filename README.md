# RÉGIE · Studio 3D — GitHub Pages

Editor independente para planejamento audiovisual, pronto para um site estático. Não exige npm, build, chave de API, login ou servidor.

## Publicar pelo navegador

1. Crie um repositório no GitHub, por exemplo `regie-studio-3d`.
2. Envie `index.html` e `.nojekyll` para a raiz da branch `main` (não envie a pasta externa que contém os arquivos).
3. Abra **Settings → Pages**.
4. Em **Build and deployment → Source**, escolha **Deploy from a branch**.
5. Selecione **main**, pasta **/(root)**, e clique em **Save**.
6. O GitHub mostrará o endereço publicado na mesma tela. A publicação pode levar alguns minutos.

Documentação: https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Com GitHub Free, use um repositório público. A publicação comum do Pages torna o site acessível pela internet; um repositório privado, por si só, não restringe os visitantes do site.

## Trazer seus mapas atuais

No RÉGIE atual, use **Baixar HTML**. No novo site, clique em **+ Integrar HTML** e selecione o arquivo exportado. As cenas serão acrescentadas no mesmo editor e mantidas no navegador utilizado. Você pode excluir a cena inicial vazia “Meu estúdio” depois de importar.

O pacote inicia vazio. Importar arquivos no navegador não faz commit no GitHub nem publica os projetos importados. Não coloque projetos ou fotos que deseja manter locais no repositório público.

## Uso

- As alterações são guardadas automaticamente no armazenamento deste navegador, quando disponível.
- **Ctrl+S / Command+S** salva uma cópia HTML; o navegador pode pedir um arquivo de destino ou baixar uma cópia.
- **Baixar HTML** exporta todas as cenas para backup ou transferência para outro computador.
- **Baixar PDF** gera o relatório no navegador.
- **+ Cenário personalizado** cria formas por descrição e importa PNG/JPG/WebP, OBJ ou elementos JSON RÉGIE.
- Imagens entram como recortes com espessura; OBJ mantém geometria 3D. A descrição é uma aproximação por formas.
- No celular, o editor permanece somente para visualização.

Limpar os dados do navegador ou trocar de dispositivo não transfere o projeto local. Use a exportação HTML como cópia recuperável.

## Diferença para a versão hospedada com plugin

GitHub Pages hospeda HTML, CSS e JavaScript estáticos. Esta versão não inclui o servidor MCP, o login ChatGPT, o histórico em nuvem ou a sincronização automática entre computadores. Para manter essas funções, o código pode ficar no GitHub, mas o backend precisa ser implantado em uma hospedagem que execute servidor e banco/armazenamento.

## Arquivos

- `index.html`: editor completo, estilos, renderizador e geração de PDF incorporados.
- `.nojekyll`: desativa o processamento Jekyll.
- `validate.mjs`: verificação local opcional; execute `node validate.mjs`.

O editor também abre diretamente com duplo clique em `index.html`. Para atualizar o site, substitua esse arquivo no repositório.
