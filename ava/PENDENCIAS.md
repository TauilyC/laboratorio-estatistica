# Pendências de revisão do AVA (v1.0)

Este conteúdo foi redigido com apoio de IA e **precisa de revisão por especialista** antes de uso em sala ou divulgação ampla.

## Conteúdo
- [ ] Revisar tecnicamente as 29 unidades (aula, erros comuns, ponte com a prática) e as 126 perguntas, com seus gabaritos e explicações.
- [ ] Conferir cada referência bibliográfica (autor, ano, edição, título).
- [ ] Conferir as citações às *Standards* (2014): capítulo e número do padrão estão em paráfrase; verificar contra o texto oficial.
- [ ] Conferir os critérios numéricos usados em exemplos (pontos de corte de índices de ajuste, 1,96 para o RCI, etc.) e declarar a fonte quando for o caso.
- [ ] Calibrar as perguntas com estudantes reais (dificuldade e discriminação). Itens em que a alternativa certa ainda é a mais longa podem ser reequilibrados.
- [ ] Revisar a linguagem (uma pessoa fora da área deveria entender a ponte com a prática).

## Marco legal e ético
- [ ] Confirmar a versão vigente da Resolução CFP nº 31/2022 e o estado do Satepsi.
- [ ] Confirmar a lista em `data-extra.js` (A.marcos).
- [ ] Revisão jurídica do texto de privacidade, caso o site passe a coletar qualquer dado.

## Direitos autorais
- [ ] O AVA não reproduz trechos das *Standards*; manter assim. Qualquer citação literal exige permissão dos editores (AERA/APA/NCME).

## Técnico
- [x] Fontes do Google removidas: Bricolage Grotesque e Source Sans 3 agora são servidas pelo próprio site (`estatistica/fonts`, licença OFL). Nota: só o Laboratório de Estatística usava fontes externas; o hub e o de Psicometria não.
- [ ] Os laboratórios usam o `localStorage` com chaves próprias; o AVA usa `ava-ep:v1`. Não há sincronização entre aparelhos (há exportar/importar).
- [ ] Teste de leitor de tela (NVDA/VoiceOver) em uma unidade completa e no quiz.
- [ ] Verificar o site publicado em `/ava/` depois do deploy.

## Auditoria científica (v1.0)
Ver `AUDITORIA.md`.

## Segurança e LGPD (ver `AUDITORIA-SEGURANCA-LGPD.md`)
- [ ] **Identificar o responsável** no aviso de privacidade (nome e canal de contato próprio, como e-mail). Hoje o aviso aponta para as *issues* do repositório público (art. 9º, III e IV).
- [ ] Confirmar com a Guara Cloud: retenção e finalidade dos logs de acesso, localização dos dados e HTTPS obrigatório com redirecionamento.
- [ ] Revogar a chave de API da Guara Cloud criada e nunca usada.
- [ ] Ativar, no GitHub, o alerta de vulnerabilidades (Dependabot) e a proteção da branch `main`.
