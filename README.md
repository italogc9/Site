# Portfólio acadêmico de Ítalo Abreu

Projeto final de Desenvolvimento de Interfaces, Ciência da Computação, CEUB, 2º semestre de 2026. Professor Dr. Felipe Batista da Silva.

O site reúne o Meu Study Hub TI, o TaskTracker e dois estudos da própria interface. Quem visita pode navegar pelos destaques, filtrar os cartões, pesquisar uma tecnologia e ajustar a leitura. O login e o contato demonstram como um formulário orienta a pessoa e valida dados no navegador. Use dados fictícios nos testes.

## Abrir e editar no computador

1. Extraia a pasta inteira do projeto. Abra o arquivo `index.html` no Chrome, Edge ou Firefox. O botão **Entrar** abre `login.html`.
2. Para editar, use **Arquivo → Abrir pasta** no VS Code e escolha a pasta que contém `index.html`. Salve a alteração e atualize a página do navegador.
3. Para usar um servidor local, se já tiver Python, abra o terminal nessa pasta e execute `python -m http.server 8000`. No Windows também pode usar `py -m http.server 8000`. Acesse http://localhost:8000/. No macOS o comando costuma ser `python3`. O servidor é opcional.
4. A página inicial, as ilustrações e os controles funcionam com os arquivos locais. Os links para trabalhos no GitHub precisam de internet. O armazenamento das preferências ao abrir por duplo clique depende de como o navegador trata arquivos locais. Pelo servidor, as páginas compartilham a mesma origem.

## Como o site foi construído

1. **Estrutura.** O HTML da atividade anterior foi organizado em cabeçalho, navegação, conteúdo principal e rodapé. As quatro páginas em `versoes/` registram os primeiros experimentos de estrutura, cor, organização dos cartões e responsividade.
2. **Layout e imagens.** A versão atual usa CSS Grid nas seções e nos cartões e Flexbox no menu e nos controles. As imagens SVG ficam em `assets/` e têm uma descrição no HTML. As regras de mídia reorganizam colunas e navegação em telas estreitas.
3. **Pesquisa e carrossel.** Cada cartão tem uma categoria e palavras de busca. Em `app.js`, `filterProjects` combina aba e texto, ignora diferenças entre maiúsculas e acentos, esconde os cartões que não correspondem e atualiza a contagem. `showSlide` troca o destaque por meio das setas ou dos indicadores. O visitante decide quando avançar.
4. **Preferências.** As cores são variáveis em `styles.css`. O JavaScript muda o tema, a escala de fonte e o contraste. Quando o navegador permite, apenas as preferências de aparência são gravadas em `localStorage`. O botão de restauração volta ao tema claro, à fonte de 100% e ao contraste padrão.
5. **Formulários.** Os campos têm rótulos, indicação de obrigatoriedade, tipo de e-mail e comprimentos mínimos. O navegador verifica a entrada antes da confirmação. As páginas mostram feedback de teste e o apagam quando os valores mudam. O projeto funciona apenas no navegador, sem autenticação ou serviço de e-mail.
6. **Revisão.** A cor da borda dos campos foi reforçada e recalculada nos dois temas. O topo passou a manter o acesso à personalização em telas pequenas. Os indicadores do carrossel ganharam uma área clicável maior, e a confirmação de dados válidos passa a desaparecer na edição. As verificações estão em `CONTRASTE.md` e `TESTES.md`.

## Onde encontrar cada parte

| Caminho | Conteúdo |
| --- | --- |
| `index.html` | Apresentação, princípios, destaques, catálogo, processo, acessibilidade, contato e rodapé |
| `login.html` | Página separada de login demonstrativo |
| `styles.css` | Cores, estados de foco, componentes, temas e adaptação à largura da tela |
| `app.js` | Interações, filtros, preferências e feedback dos formulários |
| `assets/` | Ilustrações e ícone locais |
| `versoes/` | Quatro protótipos anteriores |
| `prints/` | Capturas do portfólio e das etapas anteriores no repositório completo |
| `HISTORICO.md`, `TESTES.md`, `CONTRASTE.md`, `REFERENCIAS.md` | Histórico, verificações e fontes |

## Versionamento

A pasta de trabalho entregue já é um repositório Git na branch `main`. Abra **History** no GitHub Desktop ou execute `git log --oneline` para ver as etapas. Para publicar do computador, siga **COMECE_AQUI.txt**, na raiz do pacote. O código e a documentação foram preparados com apoio do ChatGPT, indicado na Parte D do relatório. A autoria técnica dos commits de assistência está identificada no próprio histórico.

## Exercício de demonstração

Abra **Projetos**, escolha **Acadêmicos** e pesquise `Docker`. O cartão do TaskTracker deve ficar sozinho. Com o termo ainda no campo, mude para **Interfaces** para ver o estado vazio. Em **Limpar filtros**, os quatro cartões voltam. Em **Acessibilidade**, escolha o tema escuro e aumente a fonte. Por fim, em **Contato**, preencha os campos com dados de teste, valide e edite a mensagem para observar a mudança do aviso.
