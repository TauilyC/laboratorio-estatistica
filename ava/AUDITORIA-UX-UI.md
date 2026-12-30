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

## 3. Implementado na 2ª rodada
| Recomendação | Resultado |
|---|---|
| Índice fixo na unidade | No desktop (≥ 1000 px), coluna lateral fixa com a seção atual destacada durante a rolagem (inclusive "Leituras" no fim da página) e botão "↑ Voltar ao topo". No celular, continua a faixa horizontal de chips. |
| Barra de progresso no quiz | Barra acessível (`role="progressbar"`) que avança a cada resposta. |
| Botão "Responder" desabilitado | Passa a dizer "Escolha uma opção" e vira "Responder" ao escolher. |
| Menu inferior no celular | Barra fixa com Início, Estatística, Psicometria, Revisão (com selo de pendências) e Progresso, 56 px de altura e alvos ≥ 75 px de largura; o item atual fica destacado e o rodapé não fica coberto. O menu "Menu" continua para Glossário, Standards e Sobre. |
| Confirmação ao apagar | Diálogo próprio (`<dialog>`), com foco no "Cancelar", Esc cancela, devolve o foco ao botão de origem. |
| Estado vazio da revisão | Orientação em destaque, antes do cartão, com atalho para as trilhas. |

## 4. Ressalvas que permanecem
1. **Cartão das Standards no capítulo 1 ainda é longo no celular** (~480 px) por causa das 9 unidades. Um "ver todas" recolhível resolveria.
2. **Feedback ao concluir a unidade** ainda é um bloco de texto; um momento de reconhecimento e a próxima unidade em destaque reforçariam a motivação.
3. **Rótulos em inglês** na tabela das Standards ("Validity" etc.) convivem com o português; marcar `lang="en"`.
4. **Tempo declarado** ("~20 min") mistura leitura, quiz e laboratório; separar ajudaria a planejar.
5. **A barra inferior ocupa 56 px** de uma tela de ~700 px. Em telas muito baixas (paisagem), pode ser melhor escondê-la ao rolar para baixo.
6. **Não testado:** leitor de tela (NVDA, JAWS, VoiceOver, TalkBack), zoom de texto de 200% em dispositivo real, modos de alto contraste do sistema, navegadores além do Chromium, conexões lentas e a barra inferior em aparelhos com entalhe (a margem de segurança foi prevista, mas não verificada em hardware).
