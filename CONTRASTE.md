# Contraste das cores do portfólio

Razões calculadas pela luminância relativa sRGB, em 21 de novembro de 2026. A razão é (L mais clara + 0,05) / (L mais escura + 0,05). Cada canal sRGB é linearizado antes da média ponderada de 0,2126 para vermelho, 0,7152 para verde e 0,0722 para azul.

| Uso | Tema | Frente | Fundo | Razão | Mínimo usado |
| --- | --- | --- | --- | ---: | ---: |
| Texto no cartão | Claro | `#172844` | `#FFFFFF` | 14,75:1 | 4,5:1 |
| Texto secundário no fundo da página | Claro | `#41536B` | `#F5F8FC` | 7,37:1 | 4,5:1 |
| Link sobre cartão | Claro | `#123A86` | `#FFFFFF` | 10,63:1 | 4,5:1 |
| Texto do botão principal | Ambos¹ | `#FFFFFF` | `#1547A2` | 8,55:1 | 4,5:1 |
| Texto no cartão | Escuro | `#F4F8FF` | `#15253B` | 14,50:1 | 4,5:1 |
| Texto secundário no cartão | Escuro | `#D1DEEF` | `#15253B` | 11,33:1 | 4,5:1 |
| Link sobre cartão | Escuro | `#9FC4FF` | `#15253B` | 8,69:1 | 4,5:1 |
| Borda do campo sobre o cartão | Claro | `#61748E` | `#FFFFFF` | 4,78:1 | 3:1 |
| Borda do campo sobre o cartão | Escuro | `#8DA4C1` | `#15253B` | 6,04:1 | 3:1 |
| Borda anterior do campo | Claro | `#C9D6E7` | `#FFFFFF` | 1,47:1 | 3:1 |

¹ Botão principal nos dois temas padrão. O contraste reforçado usa outras cores. A linha da borda anterior serve como comparação com a versão do dia 19. Todas as outras linhas descrevem a revisão do dia 21.

Para texto comum, o critério 1.4.3 AA prevê ao menos 4,5:1. Para texto grande, o mínimo é 3:1. A avaliação das bordas considerou o critério 1.4.11 e o limite de 3:1 para informação visual necessária à identificação do controle. A borda clara passou de 1,47:1 para 4,78:1. As medições são pontuais e cobrem as combinações da tabela.

Método e limites: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html e https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
