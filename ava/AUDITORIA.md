# Auditoria científica do AVA (v1.0)

Escopo: as 29 unidades (aula, gancho, erros comuns, ponte), as 116 perguntas com explicações, os 78 termos do glossário, o mapa das *Standards* e as referências. Método: leitura integral; recálculo de todos os exemplos numéricos; conferência de cada padrão citado contra o texto do livro (2014); conferência das referências por conhecimento da literatura (não houve consulta online a DOI/Crossref).

## 1. Corrigido nesta auditoria
| Onde | Problema | Correção |
|---|---|---|
| e12, pergunta 4 | n = 12 por grupo com d = 1,1 dá p ≈ 0,013 e IC do d ≈ [0,23; 1,95]. Os números do enunciado (p = 0,04, IC [0,05; 2,1]) não eram compatíveis. | d = 0,9 → p = 0,038, IC ≈ [0,05; 1,73]. |
| e12, relato-modelo e pergunta 3 | d = 0,56; o valor correto com DP combinado 5,26 é 0,57 (t(58) = 2,21; p = 0,031; IC [0,28; 5,72], ok). | d = 0,57. |
| e08, pergunta 4 | p = 0,08 com d = 0,6 e n = 20/grupo; o correto é p ≈ 0,065. Para n = 2.000 e d = 0,10, p ≈ 0,0016. | p = 0,07 e p = 0,002. |
| e08, aula | "IC largo é amostra pequena" simplifica demais. | Passa a incluir muita variabilidade. |
| e07, gancho | Galton: "pais muito altos têm filhos mais baixos" é afirmação média. | Reescrito como tendência média. |
| e09, padrão | O texto atribuía ao padrão 1.20 o efeito das comparações múltiplas, que não consta dele. | Separado: padrão 1.20 (incerteza) e observação do material. |
| p04, aula | O intervalo "escore ± 1,96 EPM" é uma aproximação. | Aviso incluído. |
| p13, padrão | O texto atribuía a 2.14/2.15 conteúdos misturados. 2.14 = EPM condicional; 2.15 = diferenças entre subgrupos. | Reescrito. |
| Sobre/Acessibilidade | Afirmava "descrição em texto dos gráficos" (não verificado) e alvos de 44 px (havia 38–42 px). | Texto ajustado; logotipo e filtros agora com 44 px; contraste medido (≥ 4,5:1 em claro e escuro nas páginas testadas). |

## 2. Verificado sem alteração
- Aritmética de todas as perguntas de cálculo (z, T, EPM, RCI, alfa padronizado, I-CVI, ocorrência de falsos positivos, VPP = 23%, gl do χ², 1 − 0,95¹⁰ ≈ 0,40, etc.).
- Padrões citados: 1.0–1.2, 1.4, 1.8, 1.9, 1.10, 1.11, 1.13, 1.14, 1.16–1.21, 2.0, 2.1, 2.3–2.6, 2.13–2.16, 2.19, 3.0, 3.3, 3.6, 3.12, 4.7–4.10, 4.12, 4.13, 5.1–5.4, 5.8–5.10, 5.21, 5.23, 10.1, 10.2, 10.15. O conteúdo de cada paráfrase corresponde ao texto do padrão (conferido contra o livro).
- Referências bibliográficas: ano, periódico, volume e páginas conferem com o que se conhece da literatura. Não foram consultadas bases online.
- Limiares: Hu e Bentler (CFI/TLI ≥ 0,95; RMSEA ≤ 0,06; SRMR ≤ 0,08); Cheung e Rensvold (ΔCFI ≤ 0,01); Chen (ΔRMSEA ≤ 0,015); Polit e Beck (I-CVI ≥ 0,78 com 6+ juízes; S-CVI/Ave ≥ 0,90); Cicchetti e Sparrow para κ*; Jacobson e Truax (RCI 1,96). Todos aparecem como "guia", não como regra.

## 3. Ressalvas que permanecem (decisão do autor/revisor)
1. **Critério de aprovação:** 3 de 4 acertos. Quem chuta tem 5,1% de chance de passar, e as mesmas perguntas podem ser refeitas, o que favorece memorizar. É um critério de estudo, não de certificação. Para certificar, seria preciso um banco maior e itens calibrados.
2. **Vício de comprimento:** após a reescrita, a alternativa correta é a mais longa em 54% das perguntas (acaso: 25%). Dez itens ainda têm razão acima de 1,25. Convém igualar os comprimentos manualmente.
3. **Perguntas não calibradas:** não há dados empíricos de dificuldade e discriminação; os níveis cognitivos (Lembrar a Analisar) foram atribuídos pelo redator. Um piloto com estudantes permitiria fazer análise de itens, o que seria coerente com o conteúdo do próprio AVA.
4. **Revisão espaçada:** os intervalos (1, 3, 7, 16, 35, 70 dias) seguem a lógica de Leitner e o efeito de espaçamento, mas não foram otimizados nem testados com este público.
5. **p10 (estimadores):** a afirmação de que o ML sobre Pearson subestima também as correlações entre fatores depende de assimetria dos limiares e do número de categorias (Rhemtulla et al., 2012). Está formulada de modo geral; convém ao revisor decidir se acrescenta a ressalva.
6. **Padrão 5.2 em e05:** a explicação ao usuário é do 5.1; o 5.2 trata da descrição, por quem desenvolve, dos procedimentos de construção da escala. A citação agrupa os dois.
7. **Marco legal:** conferir a Resolução CFP nº 31/2022 vigente, o Satepsi e o texto em `data-extra.js`.
8. **Revisão por especialista:** nenhuma das correções acima substitui revisão por psicometrista e estatístico, especialmente aulas (explicações em palavras próprias) e escolha de exemplos clínicos (por exemplo, a pergunta sobre pensamentos de morte no gancho de p13 deve ser avaliada quanto à sensibilidade).
