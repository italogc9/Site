# Meu Portfólio Web — Projeto Final de Desenvolvimento de Interfaces

**Autor:** Ítalo Gabriel Custódio de Abreu  
**RA:** 22602779  
**Instituição:** CEUB  
**Disciplina:** Desenvolvimento de Interfaces — 2/2026  
**Professor:** Dr. Felipe Batista da Silva

## 1. Visão geral

O projeto evolui o portfólio de HTML e CSS apresentado na atividade anterior. Nesta etapa, o site recebe identidade visual mais consistente, imagens vetoriais locais, pesquisa de projetos, filtros em abas, carrossel manual, formulário de contato, página de login demonstrativa, tema claro/escuro, ajuste de fontes, contraste reforçado, adaptação para telas menores e melhorias de navegação por teclado.

**Importante:** é uma demonstração de *front-end*. A página de login não autentica, não oferece cadastro e não envia nem armazena senhas. O formulário de contato valida os campos, porém **não envia mensagens**. Para funcionar de verdade, ambos exigiriam serviços de backend e validações no servidor.

## 2. Como executar

1. Extraia todo o ZIP para uma pasta.
2. Abra o arquivo `index.html` no Chrome, Edge, Firefox ou outro navegador moderno.
3. Clique em **Entrar** para abrir `login.html`.
4. Teste os filtros, a pesquisa, os botões do carrossel, as preferências de leitura e a validação de formulários.

Não é preciso instalar dependências. As ilustrações SVG são locais e nenhuma biblioteca de terceiros é requisitada para a interface funcionar.

**Opcional, com servidor local:** dentro da pasta do site, execute `python -m http.server 8000` e acesse `http://localhost:8000/`.

## 3. Estrutura dos arquivos

```text
index.html                  Página principal e seções de projetos
login.html                  Formulário demonstrativo de login
styles.css                  Estilos autorais e variantes de tema
app.js                      Filtros, abas, carrossel, preferências e formulários
assets/                     Ilustrações SVG e favicon próprios
versoes/                    4 versões HTML da atividade anterior
prints/                     Capturas renderizadas do site e de suas versões
README.md                   Instruções de uso e documentação
HISTORICO.md                Registro das etapas e histórico de evolução
REFERENCIAS.md              Referências acadêmicas e técnicas
TESTES.md                   Resultados do roteiro de testes
```

## 4. Construção passo a passo

### Etapa 1 — HTML semântico

Foi construída uma estrutura de portfólio com `header`, `nav`, `main`, `section`, `article` e `footer`. Os links de navegação identificam a seção de destino pelo `id`. É a base preservada nas versões antigas.

### Etapa 2 — CSS e layout responsivo

Foram definidos tokens de cores em `:root`, variáveis de plano de fundo, superfícies, fontes, bordas e cores de ação. CSS Grid organiza o hero, os projetos e os formulários. Flexbox distribui navegação e componentes menores. `@media` ajusta colunas e margens em telas menores.

### Etapa 3 — JavaScript

`app.js` implementa os comportamentos da página sem dependências externas: controle manual do carrossel; filtragem combinada de categorias e texto; setas do teclado nas abas; atualização de contagem de resultados; validação demonstrativa dos formulários; exibição de senha de teste.

### Etapa 4 — Personalização e acessibilidade

O documento identifica o idioma (`lang="pt-BR"`), utiliza rótulos de formulários, texto alternativo nas imagens, link para pular a navegação, indicadores de foco, seleção explícita das abas e do carrossel, tema claro/escuro, ajuste de fonte de 90% a 130% e opção de contraste reforçado. O carrossel **não gira automaticamente**, para evitar interromper a leitura. O recurso `prefers-reduced-motion` desativa transições para quem prefere movimento reduzido.

## 5. Como testar as funções

| Função | Ação | Resultado esperado |
|---|---|---|
| Pesquisa | Digitar `contraste` | Exibe o cartão de acessibilidade |
| Abas | Selecionar `Acadêmicos` | Exibe 2 projetos |
| Teclado | Selecionar uma aba e usar `←` ou `→` | Troca a categoria |
| Carrossel | Clicar em `→` | Abre o projeto seguinte |
| Tema | Escolher `Escuro` | Muda o tema |
| Fonte | Clicar `A+` | Vai de 100% para 110% |
| Contraste | Ativar contraste reforçado | Destaca bordas e textos |
| Contato | Preencher campos válidos e enviar | Informa que a mensagem não foi enviada |
| Login | Preencher e-mail e senha de teste | Informa que nenhuma autenticação ocorreu |

## 6. Critérios WCAG e limites da avaliação

A avaliação considera WCAG 2.2, nível AA, especialmente contraste de textos (critério 1.4.3), contraste de componentes essenciais (1.4.11), navegação por teclado (2.1.1), foco visível (2.4.7), rótulos (3.3.2) e identificação de propósito/estrutura. Uma relação de contraste mínima de **4,5:1** é exigida para texto normal, **3:1** para texto grande e **3:1** para certas informações visuais de componentes. São regras distintas. As combinações centrais de cores foram verificadas matematicamente; isso **não equivale a declarar conformidade total com a WCAG**, que exige testes adicionais, incluindo tecnologias assistivas.

As animações foram limitadas, o carrossel é manual e os botões têm nomes acessíveis. O teste em navegador inspecionou ausência de erros JavaScript, carregamento das imagens e largura de layout em resoluções de 360, 390, 768, 1024 e 1440 px. Consulte `TESTES.md` para resultados e ressalvas.

## 7. Versionamento e GitHub

Arquivos de versões anteriores foram preservados em `versoes/`. O projeto também pode ser versionado com Git:

```bash
git init
git add .
git commit -m "Entrega inicial do portfolio de Desenvolvimento de Interfaces"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git
git push -u origin main
```

**O link do repositório acima é um modelo e deve ser substituído pelo endereço real. Nenhuma publicação deste projeto final no GitHub foi feita automaticamente.**

Para publicar via GitHub Pages, abra as configurações do repositório, entre em **Pages**, escolha `Deploy from a branch`, selecione `main` e `/(root)`, e salve. Depois confirme a URL gerada pelo próprio GitHub. O projeto também pode ser executado sem internet, diretamente no computador.

## 8. Ferramentas, serviços e uso de IA

- HTML5, CSS3, JavaScript e recursos nativos do navegador.
- CSS Grid, Flexbox, media queries, armazenamento local de preferências (quando autorizado pelo navegador) e SVG.
- Git para versionamento; GitHub recomendado para hospedar as versões.
- IA generativa utilizada como apoio à construção e organização do projeto final; o código e o relatório foram produzidos com assistência automatizada. Isso deve ser declarado de forma transparente na entrega.
- Nenhum framework CSS externo (Bootstrap, Tailwind etc.) foi usado. A opção por CSS autoral permite analisar individualmente as regras e reduz dependências.

**Parte C.1 do enunciado:** o professor exigiu explicitamente uma redação **sem uso de IA**. Esse texto precisa ser escrito pelo aluno. O relatório separado indica onde inseri-lo e oferece apenas um roteiro de estudo, não uma redação para copiar.

## 9. Referências

Consulte `REFERENCIAS.md` para URLs oficiais sobre WCAG, padrões de abas/carrossel, heurísticas de Nielsen e validação de formulários.
