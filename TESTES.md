# Testes executados na interface

Data: 19/11/2026. Execução automatizada de elementos HTML/CSS/JavaScript incorporados em um navegador Chromium. As imagens SVG locais foram incorporadas ao documento durante o teste para evitar restrições do ambiente de execução. Os arquivos finais são equivalentes, mas mantêm as referências relativas aos SVGs e scripts externos.

| Teste | Resultado |
|---|---|
| Página principal: título e estrutura inicial | PASSOU |
| Carrossel: botão próximo e exibição do 2º destaque | PASSOU |
| Pesquisa `contraste`: retorna 1 projeto | PASSOU |
| Aba Acadêmicos: retorna 2 projetos | PASSOU |
| Abas com setas de teclado | PASSOU |
| Tema escuro: altera `data-theme` | PASSOU |
| Tamanho da fonte: 100% → 110% | PASSOU |
| Alto contraste: ativa a classe e o botão | PASSOU |
| Restaurar preferências | PASSOU |
| Contato: dados válidos geram aviso de não envio | PASSOU |
| Login demonstrativo: campos válidos sem autenticação | PASSOU |
| Mostrar/ocultar senha de teste | PASSOU |
| Imagens visíveis: nenhum recurso quebrado | PASSOU |
| JavaScript: nenhum erro de execução detectado | PASSOU |
| Larguras de tela: 360, 390, 768, 1024, 1440 px | PASSOU (sem rolagem horizontal) |

**Limitações:** testes automatizados e medições pontuais não são prova de conformidade global WCAG 2.2 AA. Ainda é recomendável testar com leitor de tela (NVDA/VoiceOver), zoom nativo de 200%, diferentes navegadores e usuários reais. As páginas de formulário não possuem backend e não enviam dados.
