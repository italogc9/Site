# Verificações do portfólio

## Capturas e interações de 19 de novembro de 2026

O pacote original contém capturas da interface aberta em Chromium. Naquela versão foram registrados a troca para o segundo destaque, uma busca por contraste, os ajustes visuais, a validação de contato, a tela de login e a apresentação no celular. O registro de 19/11 verificou as larguras de 360, 390, 768, 1024 e 1440 px. As capturas preservadas estão em `prints/`. Elas antecedem o reforço das bordas e a alteração dos controles do dia 21.

## Revisão local de 21 de novembro de 2026

Foram conferidos o HTML, os caminhos de arquivos e âncoras, os pares de cores e a execução das funções de JavaScript com eventos simulados a partir dos elementos do próprio HTML. Os resultados abaixo descrevem o que foi observado nesses testes de código.

| Verificação | Resultado observado |
| --- | --- |
| Digitar CONTRÁSTE na aba Todos | Um cartão, Laboratório de acessibilidade |
| Manter o termo e selecionar Acadêmicos | Zero cartões e opção de limpar os filtros |
| Limpar a busca e os filtros | Quatro cartões e foco devolvido à pesquisa |
| Selecionar Acadêmicos | Dois cartões |
| Setas, Home e End nas abas | Foco e identificação do painel acompanham a aba |
| Carrossel manual | Anterior retorna do primeiro ao terceiro, próximo volta ao primeiro e o segundo indicador seleciona o TaskTracker |
| Tema, fonte e contraste | Tema escuro, passos de 10%, limites de 90% a 130% e restauração a 100% |
| Armazenamento indisponível | O tema continua mudando na página; dados de preferência inválidos usam o valor padrão |
| Login e contato | As confirmações são apagadas na edição; o botão de exibição alterna o tipo do campo de senha |
| Conteúdo local | Links internos e imagens presentes nas duas páginas e nos quatro protótipos; IDs e rótulos referenciam elementos existentes |
| Contraste | Bordas e textos medidos nos pares descritos em CONTRASTE.md |

A validação nativa de e-mail e de tamanho é responsabilidade do navegador. No teste de lógica, o resultado válido/inválido do formulário foi simulado. Na revisão do dia 21 não houve nova sessão de teste visual em navegador, avaliação com leitor de tela ou ensaio com usuários. A verificação cobre os itens descritos.

## Repetir a demonstração no PC

1. Procure `Docker` na aba **Acadêmicos**. Deve aparecer somente **TaskTracker**.
2. Mantenha `Docker` e selecione **Interfaces**. Use **Limpar filtros** para recuperar todos os cartões.
3. No carrossel, avance do Study Hub para o TaskTracker e volte ao primeiro.
4. Use **Tab** para percorrer os controles. Nas abas, use as setas. Em **Acessibilidade**, acione tema escuro, **A+**, contraste e restauração.
5. No contato, tente validar campos vazios, depois use um nome fictício, `teste@example.com`, um assunto e uma mensagem com dez caracteres ou mais. Edite-a depois da confirmação.
6. Em **Entrar**, teste uma senha fictícia de oito caracteres, o botão **Mostrar** e o retorno ao portfólio.
