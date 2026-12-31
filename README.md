# Meu treino

Aplicativo de treino para instalar no celular. Funciona sem internet, e os treinos ficam só no aparelho.

No iPhone: abra o endereço no Safari, toque em Compartilhar e em "Adicionar à Tela de Início".

Exercícios em movimento: boneco 3D próprio, com three.js (licença MIT). Detalhes em `exercicios/LICENCA.md`.

Depois de mudar qualquer arquivo, rode `python3 ferramentas/gera-sw.py` para o celular receber a versão nova.

O perfil lê relatórios de bioimpedância (foto, print ou PDF) no próprio aparelho, com tesseract.js e pdf.js. Licenças em `leitor/LICENCAS.md`.

Esportes: o app lê o print do resumo do exercício (Fitness ou Saúde) no próprio aparelho. Um app web não tem acesso direto ao app Saúde do iPhone.

`movimento.js` mostra o exercício e carrega o `boneco.js`. Para mudar posições, veja `ferramentas/boneco/LEIAME.md`.

Análise de composição corporal (formatos C, I e D): `analise.js`. As referências por altura e sexo são uma estimativa do app, não o cálculo oficial de um aparelho.

Painel do personal: `personal.html` lê os arquivos que o aluno gera em Perfil, "Enviar para o personal". Demonstração com alunos fictícios em `personal.html#demo`. Nada vai para servidor.

`relatorio.js` monta o PDF de "Enviar para o personal". Os dados vão dentro do próprio PDF, e o painel os lê ao importar. O painel também lê PDF, foto ou print de bioimpedância.

Agenda do personal (`agenda.js`): alunos, horários, reposições, mensalidades e cobrança com Pix copia e cola. Fica só no aparelho; há cópia de segurança em Alunos. `convite.html` é a página que o aluno abre para aceitar uma reposição: os dados do convite vão no próprio link, depois do `#`. O QR code usa `qr.js` (qrcode-generator, licença MIT).

Conta e nuvem (Firebase, plano grátis): ligado por `nuvem-config.js`; com `firebase:null` o app volta a funcionar só no celular. `fogo.js` é a ponte com o Firebase, gerada de `ferramentas/nuvem/fogo-src.js` (`npx esbuild fogo-src.js --bundle --minify --outfile=fogo.js`). As regras do banco estão em `ferramentas/nuvem/firestore.rules`. `nuvem-personal.js` sincroniza a agenda e fala com os alunos; `aluno.html` é a área do aluno.

Marca: `marca.svg`, três barras (peso, músculo e gordura) formando a letra D da análise corporal. Cores: amarelo `#f5b700`, vermelho `#ee4358`, azul `#4d8bf5`, fundo `#17181a`. `entrada.html` é a tela de entrada e login. `atualiza.js` cuida das versões em todas as páginas.

Treinos na conta (`nuvem.js`, `sinc`): cada registro leva `_t`, a hora da última mudança, e o que foi apagado fica em `meu-treino-apagados`. Ao salvar, junta celular e nuvem e vale a mudança mais nova. Perfil e medidas só entram se a pessoa ligar.

Avisos do aluno ao personal usam `tipo: "falta"` e o campo `rp`: vazio = não vai na aula, `pedido` = sugere reposição, `ferias` = período de `dia` até `de`.
