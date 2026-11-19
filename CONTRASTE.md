# Análise calculada de contraste — WCAG 2.2

A razão de contraste foi obtida pelas luminâncias relativas sRGB definidas na WCAG. Textos comuns requerem no mínimo 4,5:1 para o critério 1.4.3 AA; textos grandes e informações essenciais de componentes têm referência de 3:1 em critérios próprios. Estes cálculos verificam **pares selecionados**, não certificam a página toda.

| Uso | Frente | Fundo | Contraste | AA texto normal? |
|---|---|---|---:|---|
| Texto principal • claro | `#172844` | `#FFFFFF` | **14.75:1** | Sim |
| Texto secundário • claro | `#41536B` | `#F5F8FC` | **7.37:1** | Sim |
| Botão principal • claro | `#FFFFFF` | `#1547A2` | **8.55:1** | Sim |
| Link padrão • claro | `#123A86` | `#FFFFFF` | **10.63:1** | Sim |
| Texto do carrossel | `#ECF4FF` | `#12305C` | **11.82:1** | Sim |
| Texto rodapé | `#D1DFED` | `#122D56` | **10.09:1** | Sim |
| Texto principal • escuro | `#F4F8FF` | `#15253B` | **14.50:1** | Sim |
| Texto secundário • escuro | `#D1DEEF` | `#15253B` | **11.33:1** | Sim |
| Links • escuro | `#9FC4FF` | `#15253B` | **8.69:1** | Sim |
| Tag • escuro | `#9FC4FF` | `#243E63` | **6.08:1** | Sim |
| Abas selecionadas • escuro | `#091C34` | `#8AB6FF` | **8.32:1** | Sim |

## Método

Cada canal sRGB convertido em luminância relativa; R = (Lmais clara + 0,05) / (Lmais escura + 0,05). Fórmula do [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio). A medição não inclui fundos com sombras, transparências ou todos os estados dos componentes.
