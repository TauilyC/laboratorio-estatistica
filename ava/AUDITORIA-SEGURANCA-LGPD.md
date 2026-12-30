# Auditoria de segurança e LGPD

Escopo: hub, AVA, Laboratório de Estatística e Laboratório de Psicometria, mais a configuração do servidor (nginx/Docker) e o repositório. Método: leitura do código e da configuração, busca de segredos no histórico do Git, testes automatizados em navegador (Chromium) contra o nginx real e testes com entradas hostis.

**Limite desta auditoria:** é uma revisão técnica, não um parecer jurídico nem um teste de intrusão. A adequação final à LGPD depende de decisões do controlador (identificação, base legal, contrato com o provedor) que só o responsável pode confirmar. Veja a seção 5.

## 1. Resumo

| Área | Antes | Depois |
|---|---|---|
| Fontes do Google (envio do IP a terceiros) | Laboratório de Estatística carregava de `fonts.googleapis.com` | Hospedadas no próprio site (licença OFL). Nenhuma requisição externa em nenhuma página. |
| Cabeçalhos HTTP | 3 (nosniff, referrer, frame) | + CSP, Permissions-Policy, COOP, CORP, HSTS; `server_tokens off` |
| Política de conteúdo (CSP) no AVA | nenhuma | `default-src 'none'`, scripts só do próprio site, `connect-src 'none'` |
| Arquivos internos públicos | `AUDITORIA*.md` e `PENDENCIAS.md` acessíveis pela web | Bloqueados no nginx e fora da imagem (`.dockerignore`) |
| Importação de progresso | aceitava qualquer objeto com `v:1` | Validação estrita (ids existentes, números limitados, chaves desconhecidas descartadas) |
| Dicionários por id | objetos comuns | sem protótipo (`constructor`, `__proto__` não resolvem) |
| Aviso de privacidade | genérico, sem controlador, contato, direitos ou registros do servidor | Reescrito conforme art. 9º e 18 da LGPD (ver seção 4) |

## 2. Achados e correções

| # | Gravidade | Achado | Situação |
|---|---|---|---|
| S1 | Média (privacidade) | O Laboratório de Estatística carregava fontes do Google. Cada visita enviava o IP e o navegador do estudante a um terceiro, contradizendo a promessa de "sem recursos de terceiros". | **Corrigido.** Fontes `woff2` locais (subconjunto latino, 70 KB), com `LICENCAS.txt`. Confirmado: zero hosts externos nas 8 telas testadas. |
| S2 | Média | Sem CSP. Um eventual XSS poderia carregar código externo ou exfiltrar. | **Corrigido.** AVA: sem script inline, sem origem externa, sem `connect`. Hub e laboratórios (script e estilo embutidos): `default-src 'self'`, sem origens externas. Zero violações nos testes. |
| S3 | Baixa | `add_header` em um `location` anula os do nível `server` no nginx; ao adicionar CSP isso zeraria os demais cabeçalhos. | **Tratado** com `security-common.inc` incluído em cada `location`; verificado por `curl -I`. |
| S4 | Baixa | Notas internas (`*.md`) serviriam como páginas públicas, expondo pendências e o roteiro. | **Corrigido** (nginx devolve 404; `.dockerignore` as exclui). |
| S5 | Baixa | O arquivo de progresso importado era confiado. Valores de tipo errado, enormes ou ids falsos entravam no estado e no `localStorage`. | **Corrigido** (`sane()`); 4 arquivos hostis rejeitados ou limpos; a página não quebra. |
| S6 | Baixa | `byId`/`qById` eram objetos comuns: `#/u/constructor` resolvia para uma função. | **Corrigido** (`Object.create(null)`); 7 rotas hostis dão "Página não encontrada". |
| S7 | Baixa | Versão do nginx exposta. | **Corrigido** (`server_tokens off`). |
| S8 | Informativa | `innerHTML` é usado em 3 pontos do AVA. | **Aceito, risco baixo:** o conteúdo vem apenas de arquivos estáticos do próprio repositório, nunca de entrada do usuário nem da URL. Se um dia houver conteúdo digitado pelo usuário, não usar esse caminho. |
| S9 | Informativa | O CSP precisa de `style-src 'unsafe-inline'` (a interface usa `style="..."`) e, nos laboratórios, de `script-src 'unsafe-inline'` (arquivo único). | **Aceito.** Reduz, mas não elimina, o risco de XSS nos laboratórios. Para endurecer: extrair scripts e estilos para arquivos e usar *nonce* ou *hash*. |
| S10 | Informativa | O HSTS usa `max-age` de 180 dias, sem `includeSubDomains`/`preload`, de propósito. | **Aceito.** Depende de a Guara Cloud servir HTTPS (a confirmar, seção 5). |

**Verificado e sem problema:** nenhum segredo, chave ou token no histórico do Git (busca por padrões comuns em todos os commits); autoria dos commits sem e-mail pessoal; nenhuma chamada de rede (`fetch`, XHR, beacon, WebSocket), geolocalização, cookie, *analytics*, `iframe` ou `eval` no código; nenhum campo de texto livre nos laboratórios (não há como o usuário digitar dado pessoal); nenhum cookie definido em nenhuma página.

## 3. Dados tratados (inventário)

| Dado | Onde fica | Pessoal? | Sai do navegador? |
|---|---|---|---|
| Progresso do AVA (`ava-ep:v1`) | `localStorage` | Não identifica ninguém, mas é um dado de uso | Não (só se o usuário exportar) |
| Lab. Psicometria (`psicolab-v1`) | `localStorage` | idem | Não |
| Lab. Estatística (`lie-vis`, `lie-welcome`) | `localStorage` | idem | Não |
| Arquivo `ava-progresso.json` | disco do usuário | idem | Só por ação do usuário |
| Logs de acesso (IP, data, URL, navegador) | **Guara Cloud** | **Sim** (IP é dado pessoal) | É o único tratamento fora do controle do site |

## 4. LGPD: verificação do aviso de privacidade

O aviso do AVA (Sobre → Privacidade) foi reescrito. Ele agora traz: o resumo (nenhum dado coletado), quem é o responsável e o canal de contato, o que fica no navegador e a finalidade, os registros técnicos do provedor (e o Marco Civil, Lei 12.965/2014), a ausência de compartilhamento e de transferência internacional pelo site, os direitos do art. 18 e a ANPD, a nota sobre crianças e adolescentes, o alerta para **não inserir dados reais de pacientes ou participantes** nos laboratórios, e orientações de segurança e de divulgação responsável.

Pontos de conformidade (art. 6º e 9º) e como estão:
- **Necessidade e minimização:** atendido; nada é coletado.
- **Transparência:** atendido, com a ressalva do item 5.1.
- **Segurança:** atendido para o escopo (HTTPS, CSP, validação).
- **Base legal:** como o site não coleta dado, não há tratamento pelo controlador a justificar. Os logs do provedor se amparam no cumprimento de obrigação legal (Marco Civil) e no legítimo interesse de segurança do provedor.
- **Encarregado (DPO):** para agente de pequeno porte e tratamento mínimo, a ANPD dispensa a nomeação formal (Res. CD/ANPD nº 2/2022), mas recomenda um canal de contato, que existe (com a ressalva abaixo).

## 5. O que depende de você (não resolvível no código)

1. **Identificar o responsável de forma clara** (nome e um e-mail ou formulário próprio). Hoje o aviso aponta para as *issues* do repositório público, que é um canal aberto e exige conta no GitHub. Sugestão: criar um e-mail dedicado e inseri-lo no aviso.
2. **Confirmar com a Guara Cloud:** retenção dos logs, onde os dados ficam, e se há redirecionamento obrigatório de HTTP para HTTPS. Se houver contrato ou política do provedor, vale citá-la no aviso.
3. **Revogar a chave de API da Guara Cloud** criada no início e nunca usada.
4. **GitHub:** ativar alertas de vulnerabilidade (Dependabot) e proteção da `main`; considerar a autenticação em dois fatores para a conta.
5. **Parecer jurídico:** se o ambiente for usado em disciplinas com dados reais, ou se houver coleta no futuro (cadastro, notas, e-mail), é preciso reavaliar tudo, incluindo base legal, consentimento (inclusive parental) e relatório de impacto.

## 6. Não verificado

- O site publicado (Guara Cloud): o ambiente de auditoria não alcança a internet pública. Os cabeçalhos foram testados contra o nginx 1.24 local com a mesma configuração; a imagem Docker (nginx 1.27) não foi construída aqui (sem Docker), embora a sintaxe seja a mesma. **Após o deploy, confira** com `curl -I https://SEU-SITE/ava/` se os cabeçalhos aparecem e se a página abre.
- Se o proxy da Guara Cloud acrescenta ou remove cabeçalhos; o HSTS pode já vir do provedor.
- Varredura automática de vulnerabilidades, teste de intrusão, revisão por especialista em segurança ou em direito digital.
