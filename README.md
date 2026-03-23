# Central de Socorro Rotele (Site Estático)

Estrutura simples para fluxo de atendimento:

1. Filial (`index.html`)
2. Tipo de ocorrência (`ocorrencias.html`)
3. Instruções + contatos (`detalhe.html`)

## Como usar

- Abra `index.html` no navegador para testar localmente.
- Edite `dados.js` para ajustar:
  - nomes das filiais;
  - lista de ocorrências padrão (`ocorrenciasPadrao`);
  - ocorrências específicas por filial (`ocorrenciasPorFilial`);
  - textos de instrução;
  - contatos e telefones por ocorrência.
- Na tela de contatos há dois botões por contato:
  - `Ligar` (abre discador);
  - `WhatsApp` (abre conversa com mensagem inicial automática).
- Cada contato pode ter foto individual (acima do nome), configurada em `dados.js` no campo `foto`.
  - Exemplo: `foto: "assets/contatos/nome-da-pessoa.jpg"`;
  - Se a foto estiver vazia ou ausente, o sistema mostra um avatar automático com as iniciais.
- Se `foto` estiver vazio, o sistema tenta carregar automaticamente na pasta `assets/contatos/`:
  - `assets/contatos/lucas.jpeg`
  - `assets/contatos/lucas.jpg`
  - `assets/contatos/lucas.png`
  - `assets/contatos/lucas.webp`
  - O nome é normalizado para minúsculo, sem acento e com hífen (ex.: `José Alfredo` -> `jose-alfredo.jpeg`).
- O `main.js` aplica um gabarito de telefone por nome para garantir consistência de exibição e dos botões `Ligar`/`WhatsApp`.

## Links diretos por filial (para QR Code)

Use estes links para criar os QR codes de cada caminhão:

- Campo Grande: `https://SEU-DOMINIO/ocorrencias.html?filial=campo-grande`
- Aquidauana: `https://SEU-DOMINIO/ocorrencias.html?filial=aquidauana`
- Corumbá: `https://SEU-DOMINIO/ocorrencias.html?filial=corumba`
- Coxim: `https://SEU-DOMINIO/ocorrencias.html?filial=coxim`

Substitua `SEU-DOMINIO` pelo domínio oficial quando publicar.

## Publicação

Como é um site estático (HTML/CSS/JS), pode ser publicado em qualquer hospedagem comum:

- servidor da empresa (Apache/Nginx);
- cPanel;
- Cloudflare Pages;
- Vercel/Netlify.

Basta enviar todos os arquivos desta pasta para a raiz pública do domínio.
