# Meu treino

Aplicativo de treino para instalar no celular. Funciona sem internet, e os treinos ficam só no aparelho.

No iPhone: abra o endereço no Safari, toque em Compartilhar e em "Adicionar à Tela de Início".

Ilustrações dos exercícios: [Everkinetic](https://github.com/everkinetic/data), licença CC BY-SA 4.0. Detalhes em `exercicios/LICENCA.md`.

Depois de mudar qualquer arquivo, rode `python3 ferramentas/gera-sw.py` para o celular receber a versão nova.

O perfil lê relatórios de bioimpedância (foto, print ou PDF) no próprio aparelho, com tesseract.js e pdf.js. Licenças em `leitor/LICENCAS.md`.

Esportes: o app lê o print do resumo do exercício (Fitness ou Saúde) no próprio aparelho. Um app web não tem acesso direto ao app Saúde do iPhone.

Movimento dos exercícios: `movimento/*.webp` tem 9 quadros por exercício (3 x 3), tocados por `movimento.js`.

Análise de composição corporal (formatos C, I e D): `analise.js`. As referências por altura e sexo são uma estimativa do app, não o cálculo oficial de um aparelho.

Painel do personal: `personal.html` lê os arquivos que o aluno gera em Perfil, "Enviar para o personal". Demonstração com alunos fictícios em `personal.html#demo`. Nada vai para servidor.
