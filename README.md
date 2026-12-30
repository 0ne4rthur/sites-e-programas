# Arthur Schi • Sites e programas

Site pessoal em português para apresentar serviços de desenvolvimento de sites, programas sob medida e automações. O cardápio digital, a calculadora de impressão e o resumo de pedidos usam dados fictícios. Todos os cálculos são feitos no navegador.

## Como atualizar os contatos

1. Abra o [index.html](index.html) e procure por `CONTATO: PREENCHA AQUI`.
2. Para alterar o e-mail, substitua o endereço depois de `mailto:` dentro das aspas do atributo `href`. Exemplo `href="mailto:contato@example.com"`.
3. Para o WhatsApp, acrescente o número depois de `https://wa.me/`. Use apenas dígitos, com código do país e DDD.
4. Salve as alterações. No GitHub, use **Commit changes**. Confira os botões no fim da página.

Cada botão aparece apenas quando o respectivo link está preenchido. Para deixar um canal oculto, mantenha somente o prefixo original no `href`. O repositório é público. Publique apenas dados de contato destinados à divulgação.

## Como visualizar

Abra `index.html` em um navegador moderno. O site usa HTML, CSS e JavaScript sem dependências de instalação ou etapa de compilação. Os caminhos são relativos e funcionam também em um subdiretório.

- [index.html](index.html) contém textos, links e seções.
- [estilo.css](estilo.css) define cores, tipografia, layout responsivo e estados dos botões.
- [site.js](site.js) controla o menu móvel, a navegação e as demonstrações.
- [assets/](assets/) contém as ilustrações vetoriais e a fonte [DM Sans](https://github.com/google/fonts/tree/main/ofl/dmsans), distribuída com a [licença SIL Open Font License 1.1](assets/OFL.txt).

O site não usa rastreadores, formulários de coleta nem bibliotecas externas em tempo de execução.
