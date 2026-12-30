# Auditoria pedagógica do AVA (v1.0)

Referenciais: alinhamento construtivo (objetivo, atividade e avaliação), ciclo de aprendizagem das unidades (prever, explorar, verificar, revisar), efeito do teste e da prática de recuperação, espaçamento e intercalação, carga cognitiva, feedback formativo, desenho universal para a aprendizagem. Método: medição do material (palavras, legibilidade, pré-requisitos, objetivos × perguntas), leitura do código do fluxo de estudo e testes automatizados do navegador. **Não houve teste com estudantes**; tudo abaixo é análise de desenho, não evidência de aprendizagem.

## 1. Corrigido nesta auditoria
| Achado | Correção |
|---|---|
| **Objetivos sem avaliação.** 10 objetivos declarados não eram cobertos por nenhuma pergunta: e06 (associação × causa), e07 (regressão à média), e08 (IC), e09 (η²), e11 (alternativas não paramétricas), p01 (construto e indicadores), p02 (distribuição das respostas ao item), p04 (intervalo em torno do escore), p09 (lógica da AFC), p16 (ler a curva ROC e a AUC). | Uma 5ª pergunta em cada uma dessas unidades (de 116 para 126 perguntas), com explicação. |
| **Critério fixo "3 de 4".** Com 5 perguntas deixaria de ser proporcional. | Critério de 75% (3 de 4; 4 de 5). Chance de aprovar só chutando: 5,1% (3/4) e 1,6% (4/5). |
| **Revisão espaçada contaminada pela repetição no mesmo dia.** Refazer o quiz logo depois fazia as perguntas subirem de caixa e "agendar" revisões para semanas depois, sem espaçamento real. | A caixa só avança quando a pergunta está vencida (ou é nova). Erro sempre volta ao início. Testado. |
| **Feedback de reprovação genérico** ("releia a microaula"). | Mostra as perguntas erradas, a resposta correta e a explicação, e as perguntas são sorteadas em outra ordem na nova tentativa. |
| **Referência adiantada.** A unidade p03 falava em "cargas" e "tau-equivalência" antes de a análise fatorial ser apresentada (unidades 8 e 9). | Frase de ponte explicando o termo e indicando onde ele será aprofundado. |
| **Trecho denso (p07, legibilidade Flesch-PT ≈ 18, "muito difícil").** | Reescrito com a imagem da variável latente e dos "cortes"; a segunda passagem foi simplificada. |

## 2. O que está bem
- Estrutura previsível e curta por unidade (objetivos, pergunta prévia, microaula de cerca de 145 palavras, laboratório, verificação, prática, erros comuns, leituras); legibilidade média Flesch-PT ≈ 61 (padrão "razoável").
- Pré-requisitos coerentes: nenhuma unidade pede outra posterior na mesma trilha; vínculos entre trilhas (por exemplo, p15 depende de e05; p16, de e10).
- Cada unidade tem 3 objetivos observáveis, 3 erros comuns e uma ponte com a prática profissional.
- Perguntas em quatro níveis cognitivos, com explicação de por que a resposta é a correta. As reprovações e acertos alimentam a revisão.
- Intercalação possível: o "Simulado aleatório" mistura unidades e trilhas.
- Controle do aluno (sem bloqueio de unidades), progresso visível e dados só no navegador.
- Os distratores foram escritos com base em concepções erradas comuns (por exemplo, "EP é o DP", "p é a probabilidade de H₀").

## 3. Ressalvas e recomendações (não implementadas)
1. **Microaulas curtas para temas difíceis.** Cerca de 145 palavras por unidade é pouco para AFC, TRI, invariância e bifatorial. O laboratório e as leituras precisam compensar. Recomenda-se um exemplo resolvido passo a passo e 1 ou 2 verificações dentro da aula (perguntas intercaladas), como nos cursos da OLI.
2. **Previsão (gancho) não é registrada.** O aluno apenas abre a resposta ("Já pensei na minha resposta"). Há ganho conhecido em comprometer a previsão (digitar uma frase ou escolher uma opção) antes de ver a resposta.
3. **O laboratório não é avaliado.** O botão só marca que a aba foi aberta. Uma pergunta de "predizer, mexer, comparar" depois do laboratório e uma pergunta do quiz que dependa dele aproveitariam melhor o recurso mais forte do ambiente.
4. **Feedback por alternativa.** Hoje há uma explicação por pergunta; a mesma para qualquer erro. Explicações específicas por distrator (qual concepção errada foi escolhida) elevam o valor formativo.
5. **Só há perguntas de múltipla escolha** (reconhecimento). Recuperação ativa (resposta curta, cálculo livre, "complete a frase") consolida mais. Itens de cálculo poderiam ter valores sorteados a cada tentativa.
6. **Banco de perguntas pequeno e fixo.** Com 4 ou 5 perguntas por unidade, repetir a unidade favorece memorizar as respostas. Um banco de 8 a 10 por unidade, com sorteio de 4 ou 5, resolve e permite formas paralelas.
7. **Sem teste de nivelamento.** Todos são direcionados a começar pela e01. Um miniteste por trilha permitiria pular o que já se domina.
8. **Calibração de confiança ausente.** Perguntar "quão seguro você está?" antes de mostrar a resposta ajuda a identificar o erro com convicção.
9. **Níveis cognitivos uniformes (L, C, A, N em todas as unidades).** Não há objetivos de avaliar ou criar, exceto e12 e p17. Vale incluir tarefas de produção (por exemplo, redigir o parágrafo de resultados) com modelo de resposta para autocorreção.
10. **Ordem das seções.** "Erros comuns" vêm depois da verificação. Colocá-los antes ajudaria a prevenir os erros em vez de só nomeá-los depois.
11. **Tempo estimado.** Os 15 a 30 minutos por unidade incluem o laboratório e não foram medidos. Leitura e quiz somam cerca de 7 minutos. Vale cronometrar estudantes reais.
12. **Formato único (texto).** Não há alternativa em áudio, vídeo ou resumo visual. Um mapa de conceitos por unidade e um resumo de 3 linhas ao final reduziriam a carga e ajudariam quem estuda em tela pequena.
13. **Linguagem.** Termos técnicos aparecem sem ligação automática ao glossário. Marcar a primeira ocorrência de cada termo na unidade com o link do glossário reduziria a carga de busca.
14. **Pilotar antes de usar com turmas.** Um piloto com 10 a 20 estudantes (tempo, dificuldade e discriminação das perguntas, compreensão do vocabulário, uso do laboratório) é a próxima evidência necessária.


## Atualização: integração AVA e laboratórios (tarefas por módulo)
Cada um dos 29 módulos tem 2 ou 3 tarefas observáveis (por exemplo, "ligue a regra 68–95–99,7", "iguale as médias e sorteie 10 amostras", "leve a fidedignidade a 0,97 ou mais"). O simulador verifica os controles e grava os marcadores no próprio navegador (chave `lab-ava:v1`); o AVA lista as tarefas em cada unidade com ✓/○, mostra "Concluído (2/2)" ou "Parcial" em Meu progresso e atualiza ao voltar para a aba. Abas e quiz não contam; só navegar não registra nada (testado nos 29 módulos). Nada é enviado a servidor.
**Limites:** a tarefa mede o *estado* dos controles, não a compreensão (quem ajusta os valores sem ler os resultados também a cumpre; os valores de predefinições também contam). Não há ainda previsão registrada antes de mexer, nem perguntas do quiz ligadas aos valores do simulador. O laboratório não é exigido para concluir a unidade.
