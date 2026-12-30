/* Glossário, Standards, marcos brasileiros e páginas institucionais. */
(function(A){
const E='estatistica',P='psicometria';
const g=(t,tr,d,u)=>({t,tr,d,u});
A.glossario=[
g(`Variável nominal`,E,`Categorias sem ordem (diagnóstico, estado civil).`,'e01'),
g(`Variável ordinal`,E,`Categorias com ordem, mas sem distância garantida entre elas (escolaridade, resposta Likert).`,'e01'),
g(`Variável intervalar e de razão`,E,`Valores numéricos com distâncias iguais; na razão, o zero é absoluto (tempo de reação, idade).`,'e01'),
g(`Média`,E,`Soma dos valores dividida pelo número de casos. Sensível a valores extremos.`,'e02'),
g(`Mediana`,E,`Valor central dos dados ordenados. Robusta a valores extremos.`,'e02'),
g(`Moda`,E,`Valor mais frequente. Única medida de centro possível em variáveis nominais.`,'e02'),
g(`Variância`,E,`Média dos quadrados dos desvios em relação à média (na amostra, dividida por n − 1).`,'e03'),
g(`Desvio padrão`,E,`Raiz da variância; mede, na unidade original, a distância típica das pessoas à média.`,'e03'),
g(`Erro padrão (da média)`,E,`Desvio padrão dividido pela raiz de n. Descreve a incerteza da média, não a variação entre as pessoas.`,'e03'),
g(`Intervalo interquartil`,E,`Diferença entre o terceiro e o primeiro quartis (Q3 − Q1). Medida robusta de dispersão.`,'e03'),
g(`Assimetria`,E,`Falta de simetria da distribuição. É positiva quando a cauda mais longa fica nos valores altos.`,'e04'),
g(`Curtose`,E,`Peso das caudas de uma distribuição em comparação à normal.`,'e04'),
g(`Efeito chão e efeito teto`,E,`Excesso de escores mínimos (chão) ou máximos (teto), indicando que o instrumento não discrimina nas pontas.`,'e04'),
g(`Escore z`,E,`Número de desvios padrão que um valor está acima ou abaixo da média: z = (x − média)/DP.`,'e05'),
g(`Escore T`,E,`Escala padronizada com média 50 e desvio padrão 10: T = 50 + 10z.`,'e05'),
g(`Curva normal`,E,`Distribuição simétrica em forma de sino; modelo usado para muitos fenômenos e na inferência estatística.`,'e05'),
g(`Teorema central do limite`,E,`As médias de amostras tendem a ter distribuição normal quando o n é suficiente, mesmo que a variável não seja normal.`,'e05'),
g(`Correlação de Pearson (r)`,E,`Mede a força e a direção da relação linear entre duas variáveis quantitativas (de −1 a +1).`,'e06'),
g(`Coeficiente de determinação (r² e R²)`,E,`Proporção da variância de uma variável que é explicada ou compartilhada com outra(s).`,'e06'),
g(`Correlação de Spearman`,E,`Correlação baseada em postos; adequada para variáveis ordinais ou relações monotônicas.`,'e06'),
g(`Restrição de amplitude`,E,`Redução da variância por estudar só um trecho da variável; atenua as correlações.`,'e06'),
g(`Regressão linear`,E,`Modelo que prevê uma variável quantitativa a partir de outra por uma reta: ŷ = b₀ + b₁x.`,'e07'),
g(`Resíduo`,E,`Diferença entre o valor observado e o previsto pelo modelo.`,'e07'),
g(`Regressão à média`,E,`Tendência de valores extremos serem seguidos por valores menos extremos quando a correlação é imperfeita.`,'e07'),
g(`Hipótese nula (H₀)`,E,`Hipótese de que não há efeito ou diferença na população, tomada como ponto de partida do teste.`,'e08'),
g(`Valor p`,E,`Probabilidade de obter um resultado tão extremo quanto o observado, ou mais, se a hipótese nula fosse verdadeira.`,'e08'),
g(`d de Cohen`,E,`Tamanho de efeito: diferença entre médias dividida pelo desvio padrão combinado.`,'e08'),
g(`Intervalo de confiança`,E,`Faixa de valores plausíveis para um parâmetro, a partir dos dados e do método de estimação.`,'e08'),
g(`Poder estatístico`,E,`Probabilidade de detectar um efeito real de determinado tamanho.`,'e08'),
g(`ANOVA`,E,`Análise de variância: compara três ou mais médias pela razão entre a variância entre grupos e a dentro dos grupos (F).`,'e09'),
g(`Comparações post hoc`,E,`Comparações entre grupos feitas depois de uma ANOVA significativa, com correção para múltiplos testes.`,'e09'),
g(`η² (eta ao quadrado)`,E,`Proporção da variância total explicada pelos grupos numa ANOVA.`,'e09'),
g(`Qui-quadrado (χ²)`,E,`Teste que compara frequências observadas com as esperadas em tabelas de contingência.`,'e10'),
g(`V de Cramér`,E,`Medida da força da associação entre duas variáveis categóricas (de 0 a 1).`,'e10'),
g(`Teste exato de Fisher`,E,`Teste para tabelas de contingência pequenas, que não depende de aproximações.`,'e10'),
g(`Teste não paramétrico`,E,`Teste que não supõe uma forma específica de distribuição, em geral baseado em postos.`,'e11'),
g(`P-hacking`,E,`Tentar várias análises até obter p < 0,05 e relatar só o que “funcionou”.`,'e12'),
g(`Pré-registro`,E,`Registro prévio de hipóteses, método e plano de análise, antes da coleta ou da análise dos dados.`,'e12'),
g(`Construto`,P,`Conceito teórico não observável diretamente (ansiedade, inteligência), medido por meio de indicadores.`,'p01'),
g(`Escore verdadeiro`,P,`Na teoria clássica, a parte do escore observado que reflete o traço, sem o erro.`,'p01'),
g(`Erro de medida`,P,`Parte do escore observado devida a fatores aleatórios, sem relação com o traço.`,'p01'),
g(`Fidedignidade (precisão)`,P,`Grau em que os escores são consistentes entre repetições do procedimento de medida.`,'p01'),
g(`Validade`,P,`Grau em que evidências e teoria sustentam as interpretações dos escores para usos específicos.`,'p01'),
g(`Correlação item-total corrigida`,P,`Correlação de um item com a soma dos demais itens da escala.`,'p02'),
g(`Alfa de Cronbach`,P,`Coeficiente de consistência interna; cresce com o número de itens e a correlação média entre eles.`,'p03'),
g(`Ômega (ω)`,P,`Coeficiente de fidedignidade baseado nas cargas fatoriais; admite itens com pesos diferentes.`,'p03'),
g(`Tau-equivalência`,P,`Suposição de que todos os itens medem o traço com o mesmo peso (cargas iguais).`,'p03'),
g(`Erro padrão de medida (EPM)`,P,`Variação típica de um escore individual por erro: DP × √(1 − fidedignidade). Está na unidade do escore.`,'p04'),
g(`Índice de mudança confiável (RCI)`,P,`Razão entre a mudança observada e o erro padrão da diferença; |RCI| > 1,96 sugere que a mudança não é só erro.`,'p04'),
g(`Teste-reteste`,P,`Estimativa de estabilidade: correlação entre escores de duas aplicações do mesmo instrumento.`,'p04'),
g(`Índice de validade de conteúdo (IVC)`,P,`Proporção de especialistas que julgam o item relevante; calculada por item (I-CVI) e para a escala (S-CVI).`,'p05'),
g(`Kappa modificado (κ*)`,P,`Concordância entre juízes ajustada pelo acaso, usada na validade de conteúdo.`,'p05'),
g(`Validade convergente`,P,`Evidência de que medidas do mesmo construto se correlacionam fortemente.`,'p06'),
g(`Validade discriminante`,P,`Evidência de que medidas de construtos distintos se correlacionam menos.`,'p06'),
g(`Correlação policórica`,P,`Estimativa da correlação entre variáveis latentes contínuas a partir de itens ordinais.`,'p07'),
g(`Análise fatorial exploratória (AFE)`,P,`Técnica que investiga quantos fatores explicam as correlações entre itens, sem impor uma estrutura.`,'p08'),
g(`Análise paralela`,P,`Critério para o número de fatores: compara os autovalores observados aos de dados aleatórios.`,'p08'),
g(`Rotação oblíqua`,P,`Rotação que permite correlação entre fatores; em geral mais realista em Psicologia.`,'p08'),
g(`Análise fatorial confirmatória (AFC)`,P,`Teste de um modelo fatorial especificado previamente, com avaliação de seu ajuste.`,'p09'),
g(`CFI e TLI`,P,`Índices comparativos de ajuste; quanto mais próximos de 1, melhor o ajuste relativo ao modelo nulo.`,'p09'),
g(`RMSEA`,P,`Índice de ajuste que expressa o erro de aproximação por grau de liberdade; menor é melhor.`,'p09'),
g(`SRMR`,P,`Média dos resíduos padronizados entre as correlações observadas e as do modelo; menor é melhor.`,'p09'),
g(`DWLS e WLSMV`,P,`Estimadores para AFC com itens ordinais, baseados na matriz policórica.`,'p10'),
g(`Invariância métrica`,P,`Cargas fatoriais iguais entre grupos.`,'p11'),
g(`Invariância escalar`,P,`Cargas e interceptos (ou limiares) iguais; necessária para comparar médias latentes entre grupos.`,'p11'),
g(`Modelo bifatorial`,P,`Modelo com um fator geral e fatores específicos independentes, usado para separar variância geral e específica.`,'p12'),
g(`Ômega hierárquico (ωh)`,P,`Proporção da variância do escore total atribuída ao fator geral.`,'p12'),
g(`Teoria de Resposta ao Item (TRI)`,P,`Família de modelos que relaciona o traço latente à probabilidade de resposta a cada item.`,'p13'),
g(`Discriminação (a) e dificuldade (b)`,P,`No 2PL, a inclinação da curva do item (a) e o nível do traço em que a probabilidade de endosso é 0,5 (b).`,'p13'),
g(`Função de informação`,P,`Indica a precisão do item ou teste ao longo do traço; o erro padrão condicional é 1/√informação.`,'p13'),
g(`DIF (funcionamento diferencial do item)`,P,`Diferença na probabilidade de resposta entre grupos de pessoas com o mesmo nível do traço.`,'p14'),
g(`Normas`,P,`Distribuição de escores de um grupo de referência, usada para interpretar escores individuais.`,'p15'),
g(`Percentil`,P,`Porcentagem de casos do grupo de referência com escore igual ou inferior.`,'p15'),
g(`Sensibilidade e especificidade`,P,`Proporção de casos identificados (sensibilidade) e proporção de não casos liberados (especificidade).`,'p16'),
g(`Valor preditivo positivo (VPP)`,P,`Probabilidade de a condição existir dado um resultado positivo; depende da prevalência.`,'p16'),
g(`Curva ROC e AUC`,P,`Curva de sensibilidade × (1 − especificidade) em todos os cortes; a AUC resume o desempenho (0,5 = acaso).`,'p16'),
g(`Ponto de corte`,P,`Valor do escore usado para classificar pessoas em categorias com significados distintos.`,'p16'),
g(`Standards`,P,`Standards for Educational and Psychological Testing (AERA, APA e NCME, 2014), referência para o desenvolvimento, a análise e o uso de testes.`,'p17')
];

A.standards=[
{parte:'I · Fundamentos',cap:1,en:'Validity',pt:'Validade',txt:'Interpretações dos escores para usos específicos, apoiadas por cinco fontes de evidência.',units:['p01','p05','p06','p08','p09','p12','p17','e06','e08']},
{parte:'I · Fundamentos',cap:2,en:'Reliability/Precision and Errors of Measurement',pt:'Fidedignidade/precisão e erros de medida',txt:'Consistência dos escores entre repetições, erro padrão de medida e consistência das decisões.',units:['p03','p04','p13']},
{parte:'I · Fundamentos',cap:3,en:'Fairness in Testing',pt:'Equidade na testagem',txt:'Minimizar barreiras e variância irrelevante ao construto para todos os subgrupos; adaptações e traduções.',units:['p11','p14']},
{parte:'II · Operações',cap:4,en:'Test Design and Development',pt:'Elaboração e desenvolvimento de testes',txt:'Especificações, elaboração e revisão de itens, estudos-piloto, documentação.',units:['p02','p05','p13']},
{parte:'II · Operações',cap:5,en:'Scores, Scales, Norms, Score Linking, and Cut Scores',pt:'Escores, escalas, normas, equiparação e pontos de corte',txt:'Significado dos escores em escala, qualidade das normas e justificativa dos cortes.',units:['e05','p15','p16']},
{parte:'II · Operações',cap:6,en:'Test Administration, Scoring, Reporting, and Interpretation',pt:'Aplicação, correção, relato e interpretação',txt:'Padronização da aplicação, correção rigorosa e relato compreensível.',units:[]},
{parte:'II · Operações',cap:7,en:'Supporting Documentation for Tests',pt:'Documentação de apoio aos testes',txt:'O que os manuais devem informar: uso, desenvolvimento, aplicação e correção.',units:['p17']},
{parte:'II · Operações',cap:8,en:'The Rights and Responsibilities of Test Takers',pt:'Direitos e responsabilidades de quem responde aos testes',txt:'Informação prévia, proteção dos resultados e relatos precisos.',units:[]},
{parte:'II · Operações',cap:9,en:'The Rights and Responsibilities of Test Users',pt:'Direitos e responsabilidades de quem usa os testes',txt:'Validade das interpretações, divulgação de informações e segurança do material.',units:[]},
{parte:'III · Aplicações',cap:10,en:'Psychological Testing and Assessment',pt:'Testagem e avaliação psicológica',txt:'Competência de quem avalia, escolha, aplicação e interpretação dos testes a partir de várias fontes.',units:['p17']},
{parte:'III · Aplicações',cap:11,en:'Workplace Testing and Credentialing',pt:'Testagem no trabalho e certificação',txt:'Seleção de pessoal e certificação profissional.',units:[]},
{parte:'III · Aplicações',cap:12,en:'Educational Testing and Assessment',pt:'Testagem e avaliação educacionais',txt:'Avaliações usadas em escolas e no ensino.',units:[]},
{parte:'III · Aplicações',cap:13,en:'Uses of Tests for Program Evaluation, Policy Studies, and Accountability',pt:'Uso de testes em avaliação de programas, políticas e prestação de contas',txt:'Decisões sobre programas e políticas com base em resultados de testes.',units:[]}
];

A.marcos=[
`Código de Ética Profissional do Psicólogo (Resolução CFP nº 010/2005).`,
`Resolução CFP nº 31/2022, sobre a avaliação psicológica, e o Satepsi (Sistema de Avaliação de Testes Psicológicos), que informa quais testes são favoráveis ao uso profissional. Confira sempre a versão vigente.`,
`Lei nº 13.709/2018 (Lei Geral de Proteção de Dados), com atenção a dados pessoais e a dados pessoais sensíveis, como os de saúde.`,
`Resoluções CNS nº 466/2012 e nº 510/2016, sobre a ética em pesquisa com seres humanos e em Ciências Humanas e Sociais.`,
`Estas indicações são um ponto de partida para estudo e não substituem a consulta às normas vigentes nem aconselhamento jurídico.`
];

A.sobre=[
[`O que é este ambiente`,`<p>É um ambiente virtual de aprendizagem com duas trilhas: <b>Estatística aplicada à Psicologia</b> e <b>Psicometria e validação de instrumentos</b>. Cada unidade combina uma pergunta para pensar antes, uma microaula, um módulo dos laboratórios interativos, uma verificação com explicação, a ponte com a prática e referências. As perguntas que você erra voltam depois, em intervalos crescentes (revisão espaçada).</p><p>Ele foi planejado para funcionar <b>sem cadastro</b>, no computador ou no celular, e como complemento: os laboratórios <a href="/estatistica/">de Estatística</a> e <a href="/psicometria/">de Psicometria</a> continuam disponíveis por conta própria.</p>`],
[`Como as unidades foram organizadas`,`<ul><li><b>Objetivos explícitos</b> em cada unidade, em termos do que você consegue fazer.</li><li><b>Prática frequente com retorno imediato</b>: cada verificação explica o porquê de cada resposta.</li><li><b>Níveis cognitivos variados</b>: as perguntas pedem lembrar, compreender, aplicar e analisar. A <a href="#/standards">matriz de especificação</a> mostra a distribuição.</li><li><b>Pré-requisitos sugeridos</b>, para você saber o que rever antes.</li><li><b>Revisão espaçada</b>, que ajuda a fixar o que foi estudado.</li></ul><p>As Standards (AERA, APA e NCME, 2014) orientam os temas da trilha de Psicometria e são citadas por capítulo e número de padrão, em resumos em palavras próprias.</p><p>Versão 1.0 (inicial). O conteúdo é revisado e atualizado ao longo do tempo. Se encontrar um erro ou tiver uma sugestão, avise o responsável pelo site.</p>`],
[`Privacidade e proteção de dados (LGPD)`,`<p><b>Em resumo:</b> este site foi construído para <b>não coletar dados pessoais</b>. Não há cadastro, login, formulário, cookies, ferramentas de análise de audiência, anúncios nem recursos de terceiros (fontes, scripts, imagens).</p>
<h3>Quem é o responsável</h3>
<p>O responsável (controlador) é o autor dos laboratórios interativos e deste ambiente, que os mantém sem fins comerciais. Para dúvidas ou pedidos sobre privacidade, abra uma solicitação em <a href="https://github.com/TauilyC/laboratorio-estatistica/issues" rel="noopener">github.com/TauilyC/laboratorio-estatistica/issues</a>. Por ser um espaço público, <b>não inclua dados pessoais</b> na mensagem; se for necessário, o responsável combinará outro canal.</p>
<h3>O que fica no seu navegador</h3>
<p>Seu progresso (unidades vistas e concluídas, respostas às perguntas e datas de revisão) é salvo <b>somente no armazenamento local do seu navegador</b> (chaves <code>ava-ep:v1</code>, <code>lab-ava:v1</code>, <code>psicolab-v1</code>, <code>lie-vis</code> e <code>lie-welcome</code>). A chave <code>lab-ava:v1</code> é escrita pelos simuladores para que o AVA saiba quais módulos você explorou (marcadores de quais tarefas de cada módulo foram feitas, sem registrar valores digitados ou escolhidos). Esses dados <b>não são enviados</b> ao responsável nem a ninguém e não identificam você. Finalidade: permitir que você retome os estudos. Você controla tudo: apague em <a href="#/progresso">Meu progresso</a> ou limpando os dados do site no navegador. Pode também exportar e importar o progresso como arquivo, que fica só com você.</p>
<h3>Registros técnicos do servidor</h3>
<p>Como em qualquer site, a infraestrutura de hospedagem (Guara Cloud) pode registrar dados técnicos de cada acesso, como endereço IP, data e hora, endereço acessado e tipo de navegador. Isso serve à segurança e ao funcionamento do serviço e ao cumprimento de obrigações legais do provedor (por exemplo, o Marco Civil da Internet, Lei nº 12.965/2014). O responsável do site não usa esses registros para identificar, perfilar ou acompanhar visitantes.</p>
<h3>Compartilhamento</h3>
<p>Não há compartilhamento de dados com terceiros por este site. Não há transferência internacional de dados feita pelo site; as fontes tipográficas dos laboratórios ficam hospedadas no próprio site.</p>
<h3>Seus direitos (LGPD, art. 18)</h3>
<p>Você pode pedir confirmação de tratamento, acesso, correção, eliminação, informação sobre compartilhamento e outros direitos previstos em lei. Como o responsável não mantém dados pessoais dos visitantes, a resposta usual será essa informação. A Autoridade Nacional de Proteção de Dados (ANPD) recebe reclamações em <a href="https://www.gov.br/anpd" rel="noopener">gov.br/anpd</a>.</p>
<h3>Crianças e adolescentes</h3>
<p>O conteúdo é dirigido a estudantes e profissionais. O site não coleta dados de ninguém, inclusive de menores de idade.</p>
<h3>Importante para o seu uso</h3>
<p>Os laboratórios usam <b>dados simulados</b>. Não digite, cole nem importe dados de pacientes, de participantes de pesquisa ou de outras pessoas reais em nenhuma ferramenta desta página, e não coloque dados pessoais no arquivo de progresso.</p>
<h3>Segurança</h3>
<p>O site é servido por HTTPS e usa uma política de segurança de conteúdo que impede o carregamento de scripts de fora. O código é aberto no repositório do projeto. Se encontrar uma falha de segurança, avise pelo endereço acima, sem divulgar detalhes publicamente.</p>
<p class="small muted">Versão deste aviso: dezembro de 2026. Mudanças relevantes serão registradas no repositório.</p>`],
[`Acessibilidade`,`<p>O ambiente foi pensado para uso por teclado (Tab, Shift+Tab, Enter e setas), com ordem lógica de leitura, link de salto para o conteúdo, contraste de texto medido acima de 4,5:1 nas páginas principais (tema claro e escuro), alvos de toque de pelo menos 44 pixels, respeito à preferência por menos movimento e adaptação automática ao tema claro ou escuro do aparelho. Esta versão ainda não passou por avaliação com leitores de tela; os gráficos dos laboratórios são visuais e podem exigir apoio. Se encontrar uma barreira, conte ao responsável pelo site para que possamos corrigir.</p>`],
[`O que este material não é`,`<ul><li>Não substitui formação, supervisão ou a leitura das fontes originais.</li><li>Não é manual de nenhum teste e não autoriza o uso de instrumentos, que depende de formação, normas profissionais e da avaliação do caso.</li><li>Não reproduz o texto das Standards, que têm direitos autorais: apresenta resumos em palavras próprias com indicação do capítulo e do padrão. Consulte o texto oficial para decisões profissionais.</li><li>Não substitui orientação jurídica sobre as normas brasileiras citadas.</li></ul>`],
[`Créditos`,`<p>Laboratórios interativos de Estatística e de Psicometria e este ambiente de aprendizagem, publicados neste mesmo site. As referências bibliográficas estão ao final de cada unidade.</p>`]
];
})(window.AVA);
