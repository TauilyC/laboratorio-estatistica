# Auditoria de UX/UI do AVA (v1.0)

Método: avaliação heurística (Nielsen), inspeção visual de capturas em 320, 375, 768, 1100 e 1440 px, testes automatizados no navegador (teclado, foco, rotas, estados de erro, armazenamento bloqueado, overflow horizontal, contraste, alvos de toque), tema claro e escuro. **Não houve teste com usuários, leitor de tela real nem dispositivos físicos.**

## 1. Corrigido nesta auditoria
| Achado | Gravidade | Correção |
|---|---|---|
| A explicação da resposta aparecia **abaixo** do botão "Próxima pergunta", e o foco ia para o botão. Quem avança rápido pula o feedback. | Alta | Feedback antes do botão (ordem visual e de leitura). |
| Certo e errado se distinguiam **só pela cor** (verde e vermelho), o que falha em daltonismo (WCAG 1.4.1). | Alta | Marcadores de texto: "✓ Resposta certa" e "✗ Sua resposta". |
| Tabela das Standards no celular: rolagem horizontal e linhas de ~700 px. | Alta | Tabelas viram cartões com rótulos no celular (Standards e Meu progresso). |
| Cabeçalho fixo de 103 px no celular (marca e Menu em duas linhas), ≈14% da tela. | Média | 53 px, marca em uma linha com o Menu. |
| Chips de seção da unidade ocupavam 3 linhas (≈330 px) antes do conteúdo. | Média | Uma linha com rolagem horizontal (63 px). |
| Na página inicial do celular, a ação principal ("Comece por aqui") ficava abaixo de 4 cartões explicativos. | Média | Ação principal vem primeiro; o ciclo de estudo fica em grade compacta de 2 colunas. |
| **Esc** não fechava o menu móvel. | Média | Esc fecha e devolve o foco ao botão Menu. |
| Endereço inválido (`#/u/zzz`) mostrava silenciosamente o início. | Média | Página "Página não encontrada" com botão para o início. |
| Com armazenamento bloqueado (navegação privada rígida), o progresso se perdia **sem aviso**. | Média | Aviso visível no topo da página. |
| Logotipo (38 px) e filtros do glossário (42 px) abaixo de 44 px. | Baixa | Corrigidos na auditoria científica. |

## 2. Verificado e correto
- Sem overflow horizontal em 10 rotas × 5 larguras (320 a 1440 px).
- Link "Pular para o conteúdo" é o 1º foco e funciona; foco visível em todos os controles testados; ordem de Tab lógica.
- Título da aba muda por rota; o foco vai para o conteúdo; a rolagem volta ao topo; o botão Voltar do navegador funciona.
- Landmarks (cabeçalho, navegação, principal, rodapé), um único `h1` por página, `lang="pt-BR"`.
- Contraste de texto ≥ 4,5:1 nos temas claro e escuro nas páginas medidas.
- Tipografia confortável (linha de ~70 caracteres), hierarquia clara, tema escuro coerente, impressão prevista.
- Menu móvel fecha ao escolher uma opção, e o foco vai para o conteúdo.
- Nenhuma requisição externa no AVA e nenhum erro de JavaScript nos fluxos testados.

## 3. Ressalvas e recomendações (não implementadas)
1. **Navegação dentro da unidade:** a página é longa (cerca de 2.500 px no desktop). Os chips de seção rolam até a seção, mas não acompanham a leitura. Um índice fixo lateral no desktop e o botão "voltar ao topo" ajudariam.
2. **Botão "Responder" desabilitado** em cinza claro não explica por que está inativo. Trocar por "Escolha uma opção" ou manter ativo com mensagem.
3. **Cartão das Standards no capítulo 1 ainda é longo no celular** (~480 px), por causa das 9 unidades relacionadas. Um "ver todas" recolhível resolveria.
4. **Indicador de pergunta e de nível** (chips) é discreto. Uma barra de progresso do quiz daria noção de avanço.
5. **Confirmação ao apagar o progresso:** existe (diálogo nativo do navegador, com aviso de que é irreversível). Funciona, mas é visualmente destoante e pouco acessível em alguns leitores de tela; um diálogo próprio, com foco gerenciado, seria mais consistente.
6. **Estados vazios:** a Revisão e Meu progresso sem dados mostram contagens zeradas. Mensagens orientadoras ("Responda uma unidade para começar a revisão") ajudam a primeira visita.
7. **Menu móvel:** abre como lista vertical no topo. Para quem rola muito, um menu inferior fixo com os 3 destinos principais (Início, Trilhas, Revisão) é mais alcançável com o polegar.
8. **Feedback ao concluir unidade:** só um bloco textual. Um momento de reconhecimento claro (e o link para a próxima unidade em destaque) reforça a motivação.
9. **Rótulos em inglês na tabela das Standards** ("Validity" etc.) convivem com o português; considerar identificar o idioma (`lang="en"`).
10. **Linha do tempo de tempo declarado** ("~20 min") compete com o rótulo "com laboratório". Separar "leitura e quiz" de "laboratório".
11. **Não testado:** leitor de tela (NVDA, JAWS, VoiceOver, TalkBack), zoom de texto de 200% em dispositivo real, modos de alto contraste do sistema, navegadores além do Chromium, conexões lentas.
