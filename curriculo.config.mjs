// Conteúdo do currículo (curriculo.md).
// Regras: nada que identifique a empresa (nome, pessoas, IDs, prints internos), sistemas de terceiros pelo tipo,
// a ferramenta de automação sem nome, sem travessões. Número só se for do próprio trabalho (taxa de erro,
// atualizações, quantidade de textos, links, campos ou registros), nunca faturamento, volume de vendas ou dado de cliente.
// Tom: linguagem simples, para quem não conhece os sistemas da empresa entender o que cada coisa resolve.
// Gestor de automação que constrói com IA (vibe coding com o Claude), não programador.
//
// Marcas em cada item:
//   emUso: true      → está rodando no dia a dia (conta no "em uso hoje" do perfil)
//   andamento: true  → ainda não foi entregue (não conta em "projetos entregues")
//   slug             → âncora do item (o perfil aponta para elas)
//   imagem           → animação que aparece depois do item
// {atualizacoes} e {semanas} no texto viram os números do histórico da plataforma (perfil.config.mjs → atividade).

export default {
  cargo: 'Gestor de automação · integrações, IA e sistemas sob medida',
  local: 'Belo Horizonte, MG',

  resumo:
    'Sou gestor de automação. Meu trabalho é fazer os sistemas de uma empresa conversarem entre si e tirar da equipe o trabalho repetido: passar pedido de um sistema para outro, avisar o cliente do boleto, conferir se o pagamento caiu, vigiar compra suspeita. Não venho da programação: construo com IA, no que hoje se chama vibe coding. Eu explico o problema em português, o Claude escreve o código comigo e eu testo, ajusto e coloco para funcionar. Tudo passa por teste antes de ligar, primeiro com um item e depois com o resto, e continua sendo acompanhado depois.',

  // os 5 trabalhos mais fortes, uma linha cada (aparecem antes da lista completa)
  destaques: [
    'Construí do zero, com IA, a plataforma de gestão que quatro áreas da empresa usam todo dia.',
    'Liguei o sistema de vendas ao de notas fiscais: o pedido passa sozinho para a empresa certa, sem ninguém digitar de novo.',
    'Criei um alerta que barra compra suspeita antes de o produto sair: quatro pedidos suspeitos já foram barrados.',
    'Coloquei no WhatsApp o boleto antes de vencer, a consulta de pedido pelo próprio cliente e o contato do site direto no vendedor.',
    'Levei a fábrica para um sistema novo e o blog para um site novo, sem perder dados nem visitas do Google.',
  ],

  glossario: [
    ['ERP', 'o sistema que emite as notas fiscais e controla o estoque da empresa'],
    ['CRM de vendas', 'o sistema onde os vendedores registram clientes e pedidos'],
    ['Marketplace', 'loja grande na internet onde a empresa também vende, ao lado de outras marcas'],
    ['Integração', 'dois sistemas trocando informação sozinhos, sem ninguém copiar e colar'],
    ['API e webhook', 'as "portas" que um sistema abre para outro buscar dados ou ser avisado na hora'],
    ['Homologação', 'a bateria de testes que prova que uma integração funciona antes de ela ser liberada'],
    ['Chargeback', 'quando o comprador contesta uma compra no cartão e o valor pode ser devolvido a ele'],
    ['Lead', 'pessoa que deixou o contato pedindo para falar com a empresa'],
    ['Vibe coding', 'construir software conversando com uma IA, que escreve o código a partir da explicação'],
  ],

  experiencia: [
    {
      area: 'Sistemas',
      itens: [
        {
          slug: 'plataforma-de-gestao',
          titulo: 'Plataforma de gestão',
          emUso: true,
          texto:
            'Um sistema na internet, feito do zero com IA, onde quatro áreas da empresa trabalham todo dia. Ele junta numa tela só o que fica espalhado em vários sistemas. Vendas online (três marketplaces): as vendas do dia em tempo real, as perguntas dos clientes respondidas ali mesmo, o preço dos revendedores vigiado, promoções, anúncios pagos e o estoque guardado nos depósitos dos marketplaces. Financeiro: quanto sobra de cada venda depois das taxas e impostos, a conferência do que caiu na conta e a baixa no ERP com um clique, cheia de travas para não errar. Comercial e marketing: vendas por vendedor e região, as conversas da equipe no WhatsApp, a loja, o blog e uma central que avisa quando alguma automação falha e explica o motivo em português. A equipe ainda conversa e faz chamada de vídeo ali dentro, cada pessoa vê só a sua área e o login tem verificação em duas etapas. São {atualizacoes} atualizações em {semanas} semanas.',
          ferramentas: ['Claude (vibe coding)', 'Next.js', 'Supabase', 'Cloudflare', 'WebRTC', 'Claude API'],
          imagem: 'destaque',
        },
      ],
    },
    {
      area: 'Sistemas que conversam entre si',
      itens: [
        {
          slug: 'pedido-b2b-no-erp-certo',
          titulo: 'Pedido de loja direto no ERP certo',
          emUso: true,
          texto:
            'Quando um vendedor fecha um pedido com uma loja, o pedido passa sozinho do CRM de vendas para o ERP da empresa certa (são duas empresas no mesmo grupo), já com as parcelas, os códigos dos produtos e as observações. Um serviço na nuvem apaga em menos de um segundo uma cópia repetida que o sistema original criava. Em uso desde outubro, sem erro nas primeiras semanas.',
        },
        {
          slug: 'lead-direto-no-whatsapp',
          titulo: 'Contato do site direto no WhatsApp do vendedor',
          emUso: true,
          texto:
            'Quem preenche o formulário do site vira contato, entra no funil de vendas e recebe a primeira mensagem no WhatsApp do vendedor da sua região, sem ninguém precisar repassar. Em uso desde julho, com erro em menos de 0,2% das vezes. Em outubro a empresa trocou a ferramenta de e-mail marketing e o fluxo foi refeito sem parar de receber contatos.',
        },
        {
          slug: 'homologacao-de-api',
          titulo: 'Acesso liberado para um parceiro, com teste antes',
          texto:
            'Uma consultoria parceira precisava ler dados do CRM de vendas. Cada rota de acesso passou por homologação antes de ser liberada, só para leitura: 10 testadas e 7 já liberadas. Junto foi um PDF explicando, área por área, todas as automações da empresa.',
        },
        {
          slug: 'operacoes-em-lote',
          titulo: 'Mudanças em massa sem errar',
          texto:
            'Quando é preciso mexer em centenas de registros de uma vez, faço pela integração e não à mão: mais de mil oportunidades criadas no funil de vendas, a carteira de uma região passada para uma nova vendedora e mais de 2 mil promoções antigas desativadas na loja virtual. Sempre testando com poucos itens, guardando uma cópia antes e conferindo no fim: zero repetido e zero falha.',
        },
        {
          titulo: 'Mesmo preço na loja física e no site',
          texto: 'A loja física passou a vender pelo mesmo preço do site: 117 preços atualizados de uma vez pela integração, cada um conferido depois de gravado, com uma cópia dos preços antigos guardada antes.',
        },
        {
          titulo: 'Cadastros de clientes completos',
          texto: 'Levantei os clientes sem telefone no ERP, separados por cidade e vendedor, e completei os cadastros pela integração, conferindo campo a campo depois de gravar cada um.',
        },
        {
          titulo: 'Contatos recuperados',
          texto: 'Contatos do site que tinham saído da fila de processamento foram reenviados pela integração e chegaram aos vendedores, sem perder nenhum.',
        },
        {
          titulo: 'Relatórios que o sistema não mostra',
          texto: 'Dados puxados direto das integrações do CRM de vendas e do WhatsApp quando a tela do sistema não mostra o recorte que a gestão precisa.',
        },
      ],
    },
    {
      area: 'WhatsApp e atendimento',
      itens: [
        {
          slug: 'consulta-de-pedido-no-whatsapp',
          titulo: 'Cliente consulta o pedido sozinho no WhatsApp',
          emUso: true,
          texto:
            'O cliente manda o número do pedido ou o CPF e recebe na hora onde está o pedido, os itens, a previsão e o código de rastreio, puxados do ERP. Se precisar, é passado para uma pessoa da equipe. Em uso desde outubro.',
        },
        {
          slug: 'lembrete-de-boleto',
          titulo: 'Boleto chega antes de vencer',
          emUso: true,
          texto:
            'Um dia antes do vencimento, o cliente recebe o boleto em PDF no WhatsApp, enviado pela equipe da região dele. O PDF é gerado na hora, em cerca de 7 segundos, e há uma trava para ninguém receber duas vezes. Em uso desde novembro.',
        },
        {
          slug: 'reativacao-de-clientes',
          titulo: 'Campanha para clientes que pararam de comprar',
          texto:
            'Clientes sem compras recentes receberam no WhatsApp uma oferta com o valor calculado para cada um, a partir do último pedido. Mais de 400 mensagens enviadas pela integração, com uma página ao vivo mostrando quem recebeu, leu, respondeu e comprou.',
        },
        {
          titulo: 'Por que a mensagem não chegou',
          texto:
            'Analisei três meses de mensagens do WhatsApp que voltavam com erro: perto de 95% eram bloqueios do próprio WhatsApp para aquele destinatário, e não defeito no texto. Com isso a equipe parou de refazer modelos que estavam certos.',
        },
        { titulo: 'Triagem do WhatsApp comercial', emUso: true, texto: 'Um robô de atendimento que olha o horário, a região e se o contato é novo ou já é cliente, e manda cada conversa para a pessoa certa.' },
        {
          titulo: 'Etiqueta que vira oportunidade',
          emUso: true,
          texto: 'O vendedor marca a conversa com uma etiqueta e a oportunidade entra sozinha no funil de vendas, sem duplicar; vale também para quem chega pelo Instagram. Zero erro até hoje.',
        },
        { titulo: 'Aviso de pedido para o vendedor', texto: 'Pedido novo das cidades de um vendedor chegava no WhatsApp dele com o cliente e um botão para abrir o pedido, sem aviso repetido.' },
        { titulo: 'Listas de prospecção no funil', texto: 'A planilha de possíveis clientes do vendedor vira oportunidades na etapa certa do funil, sem duplicar, e separa quem não tem WhatsApp.' },
        { titulo: 'Entrada de campanha', texto: 'A frase de um anúncio leva quem chama no WhatsApp para um atendimento próprio da campanha, que já cria a oportunidade e passa para o gerente.' },
        { titulo: 'Campanha de primeira compra', texto: 'Mensagens no WhatsApp separadas por região e por origem do contato, com acompanhamento em etapas e relatório de entrega, leitura e resposta.' },
        { titulo: 'Aviso de pedido enviado', texto: 'Oito modelos de mensagem aprovados pela Meta, um para cada transportadora, com botão de rastreio. Pronto e testado.' },
        { titulo: 'Nota fiscal pelo WhatsApp', andamento: true, texto: 'O serviço que transforma a nota em PDF já está no ar; o envio ao cliente quando o pedido é faturado está em teste.' },
      ],
    },
    {
      area: 'Prevenção de fraude e controles',
      itens: [
        {
          slug: 'alerta-de-compra-suspeita',
          titulo: 'Alerta de compra suspeita',
          emUso: true,
          texto:
            'Cada compra nova do site é conferida contra seis sinais de golpe, como um cadastro que já contestou compra antes ou um endereço já usado em fraude por outra pessoa. Se algo aparece, o financeiro recebe no WhatsApp o nível de risco, o motivo e um botão que abre o pedido, antes de o produto ser enviado. Quatro pedidos suspeitos foram barrados antes do envio, e o teste com 30 dias de pedidos não acusou nenhuma compra honesta.',
        },
        {
          slug: 'rastreio-contra-chargeback',
          titulo: 'Defesa contra contestação de compra',
          emUso: true,
          texto:
            'Quando um comprador contesta uma compra no cartão (chargeback), a empresa precisa provar que entregou. Um script cruza a lista de contestações com o ERP e devolve o código de rastreio de cada pedido dentro do prazo. Roda três vezes por semana e encontra sozinho mais de 90% dos pedidos.',
        },
        {
          titulo: 'Relatório semanal de contestações',
          emUso: true,
          texto: 'Toda semana desde agosto: quem contestou, se é reincidente e que padrões se repetem. A mesma base alimenta o alerta de compra suspeita.',
        },
      ],
    },
    {
      area: 'Estoque',
      itens: [
        {
          titulo: 'Estoque dos marketplaces batendo com o ERP',
          emUso: true,
          texto:
            'Parte do estoque fica guardada nos depósitos dos próprios marketplaces. Conferi esse estoque com o ERP e acertei as diferenças pela integração, uma a uma e com opção de desfazer. Desde então, uma conferência semanal mostra a diferença de cada produto e o acerto sugerido.',
        },
        {
          titulo: 'Planilhas que buscam o saldo sozinhas',
          texto:
            'Na planilha de contagem do depósito, um botão busca o saldo do produto no ERP; quem conta só digita o que viu na prateleira e já vê a diferença. Na planilha de uma campanha de preços, o estoque das duas empresas entrou sozinho, com os itens zerados em destaque.',
        },
        { titulo: 'Varredura de estoque', texto: 'Um fluxo que passa pelo catálogo inteiro, separa o que está sem saldo ou abaixo do mínimo e prepara um resumo com IA. Pronto e testado.' },
      ],
    },
    {
      area: 'Fábrica',
      itens: [
        {
          slug: 'migracao-do-erp-da-fabrica',
          titulo: 'Mudança de sistema da fábrica',
          texto:
            'A fábrica trocou de sistema e eu levei os dados técnicos do antigo, que não exporta tudo, para o novo: fórmulas, versões de cada produto com embalagem, especificações de qualidade, custos, imagens e textos de rótulo lidos de fotos. Com piloto de um item antes de cada lote: 204 produtos extraídos sem erro e 1.176 de 1.182 percentuais de fórmula idênticos na conferência (as diferenças foram corrigidas).',
        },
        {
          titulo: 'Estoque mínimo pelo consumo real',
          texto:
            'O estoque mínimo e máximo de 150 matérias-primas foi calculado com o consumo real dos últimos seis meses, juntando o sistema antigo e o novo, para a fábrica saber a hora de comprar. Também entraram o estoque inicial de insumos (380 registros, zero erro) e a lista de documentos da fábrica com prazo de vencimento e os certificados anexados.',
        },
        {
          titulo: 'Conferência das compras e do estoque da fábrica',
          texto: 'Refiz o saldo de cada insumo a partir de todas as entradas e saídas para achar onde o estoque e as notas de compra deixaram de bater, sem alterar nada no sistema.',
        },
        {
          titulo: 'Dados fiscais e códigos de barras',
          texto:
            'Classificação fiscal de 133 produtos conferida entre quatro sistemas, códigos fiscais que faltavam preenchidos em 29 versões, tabela de preços regravada (134 registros, zero erro) e 24 códigos de barras de produtos novos gerados e ativados, com um passo a passo ilustrado.',
        },
      ],
    },
    {
      area: 'Relatórios e análises',
      itens: [
        { titulo: 'Relatório comercial semanal', emUso: true, texto: 'As vendas da semana e o andamento do funil do WhatsApp numa apresentação de formato fixo, gerada toda semana com IA.' },
        { titulo: 'Quanto custa vender em cada marketplace', texto: 'Tudo o que sai de cada venda em três marketplaces (comissão, frete, anúncios, armazenagem), por pedido, produto e mês, conferido com o extrato oficial. Virou tela da plataforma de gestão.' },
        { titulo: 'Leitura do atendimento comercial', texto: 'Quanto cada modelo de mensagem é respondido e os pontos fortes e de atenção de cada vendedor.' },
        { titulo: 'Metas por vendedor', texto: 'Meta de cada vendedor a partir do último trimestre, com ajuste para os meses mais fracos do ano.' },
        { titulo: 'Descontos de uma campanha sazonal', texto: 'A campanha do ano anterior cruzada com a tabela de preços: faixas de desconto por grupo de produto e o efeito simulado no lucro.' },
        { titulo: 'Tempo de resposta nos marketplaces', texto: 'Quanto tempo a empresa leva para responder o cliente e por que algumas vendas dão problema, com um plano de meta.' },
        { titulo: 'Preço dos revendedores', texto: 'Anúncios de revendedores comparados ao preço da loja oficial; o levantamento ainda achou uma marca falsa copiando o produto.' },
        { titulo: 'Revisão do site', texto: 'Páginas, links, buscas no Google e acessibilidade revisados: 43 pontos encontrados, entregues em ordem de prioridade.' },
      ],
    },
    {
      area: 'Blog, conteúdo e documentos',
      itens: [
        {
          slug: 'migracao-do-blog',
          titulo: 'Blog novo sem perder as visitas do Google',
          texto:
            'O blog antigo foi levado para um site novo em WordPress: 142 textos convertidos e publicados com capas novas feitas com IA, 144 endereços antigos apontando para os novos (para o Google não perder o caminho) e os 199 textos do blog com nota verde de SEO e de leitura. Concluída em outubro.',
        },
        {
          titulo: 'Saúde semanal do blog',
          emUso: true,
          texto: 'Toda segunda, uma rotina com IA olha como cada texto está indo no Google, explica o que caiu e sugere o ajuste, que só entra com aprovação.',
        },
        { titulo: 'Documentos para preencher no computador', texto: 'Um guia de boas-vindas para novos funcionários (24 páginas, 152 campos) e um roteiro de conversa individual, com os campos colocados por script sem mexer no visual.' },
        { titulo: 'Material de treinamento redesenhado', texto: 'Um material de treinamento de produto refeito em três versões, mudando cores e imagens direto no PDF sem alterar nenhuma palavra.' },
        { titulo: 'Propostas para a diretoria', texto: 'Propostas em PDF com regra, simulação e cronograma em gráfico, com versões para a diretoria e para a equipe.' },
      ],
    },
  ],

  outros: [
    'Vendedor com IA: plano de um atendente que responde no WhatsApp, manda áudio e liga para o cliente, com opções, custos e etapas.',
    'Orçamento feito direto no ERP pela plataforma de gestão: estudo e mapeamento campo a campo.',
    'Fechamento mensal da comissão de influenciadores com IA, a partir da planilha exportada; virando ferramenta dentro da plataforma.',
    'CRM de prospecção regional: projeto de um sistema com mapa de lojistas, funil e assistente de IA.',
    'Assistente de IA para mensagens do Instagram, que separa dúvida de produto, pedido, parceria e influenciador (protótipo testado).',
  ],

  proprios: [
    'LC Automações (@lcautomacoes.ai): 13 vídeos curtos animados feitos em código com IA, com narração, legenda que acende palavra a palavra e trilha própria, mais 13 posts e 4 carrosséis para o Instagram e o LinkedIn.',
    'Este perfil: as artes animadas, o README e este currículo saem de um script feito com o Claude; os números vêm direto do histórico da plataforma e do próprio currículo.',
    'Cópia de segurança diária do meu ambiente de trabalho com IA (memória, conversas e arquivos), com restauração testada em outro computador.',
  ],

  competencias: [
    ['Integrações', 'ligar sistemas por API e webhook: ERP, CRM, WhatsApp, marketplaces, loja virtual, pagamento, blog e sistema de fábrica'],
    ['Teste antes de ligar', 'homologação, piloto com um item antes do resto, cópia de segurança e conferência no fim'],
    ['Automação sem código', 'fluxos de automação, robôs de atendimento e WhatsApp Business com modelos aprovados pela Meta'],
    ['IA no dia a dia', 'vibe coding com o Claude, rotinas agendadas com IA, imagens feitas com IA e análise de conversas'],
    ['Acompanhamento', 'conferências diárias e semanais que só avisam quando algo foge do esperado'],
    ['Dados e relatórios', 'planilhas, relatórios e apresentações que se montam sozinhos'],
    ['Segurança e LGPD', 'verificação em duas etapas, acesso por área, revisão antes de publicar e cuidado com dado pessoal'],
  ],

  // formacao: ['...'] (opcional: aparece como a seção "Formação" no fim do currículo)
};
