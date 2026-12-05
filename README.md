# Vorian

Site estático responsivo de apresentação e captação de contatos para cartas de crédito imobiliário.

## Arquivos
- `vorian-logo.webp`: logotipo original fornecido pelo proprietário, otimizado para web
- `index.html`: página principal
- `style.css`: estilos
- `app.js`: formulário que abre mensagem no WhatsApp
- `config.js`: configurações de contato
- `privacidade.html`: política de privacidade
- `vercel.json`: configuração de deploy

## Publicação
Conecte este repositório à Vercel. Framework: Other. Build command: vazio. Output directory: vazio.

## Atenção
Verifique dados de contato, documentação e requisitos legais e de publicidade antes de anunciar. O formulário não armazena leads automaticamente.

## Animações
`motion.js` adiciona revelações progressivas, microinterações e indicador de leitura sem dependências. O vídeo da versão experimental foi removido. Respeita a preferência de movimento reduzido.

## Simulador e guia
Simulação hipotética: entrada e saldo são percentuais independentes do crédito; parcela média = saldo / meses. Não é cotação. Guia horizontal com scroll nativo, setas, teclado e suporte a movimento reduzido.

## Estilos e domínio
As páginas incorporam a folha de estilos para tolerar falhas no carregamento de CSS. Ao modificar style.css, sincronize o bloco vorian-styles em ambas as páginas. Scripts e logotipo usam caminhos absolutos.
