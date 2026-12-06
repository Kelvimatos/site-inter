/* ==========================================================================
   INTER SUPER APP — Structured Application Data (Cardholder: KELVI)
   ========================================================================== */

(function (global) {
  'use strict';

  const Kelvi = (global.Kelvi = global.Kelvi || {});

  Kelvi.DATA = {
    holderName: 'KELVI',

    marqueeRows: [
      ['Pix', 'Investimentos', 'Global Account', 'Inter Shop'],
      ['Loop', 'Seguros', 'Conta PJ', 'Seven']
    ],

    cards: [
      {
        id: 'gold',
        name: 'Gold',
        tierTag: '',
        finish: 'kcard--gold',
        chip: 'kelvi-chip-gold',
        rate: 10,
        rateLabel: 'R$ 10',
        decimals: 0,
        number: '5412 •••• •••• 5678',
        valid: '12/31',
        cvv: '418',
        perk: 'Cartão sem anuidade, pontos no Loop e cashback direto na conta.'
      },
      {
        id: 'platinum',
        name: 'Platinum',
        tierTag: 'platinum',
        finish: 'kcard--platinum',
        chip: 'kelvi-chip-silver',
        rate: 5,
        rateLabel: 'R$ 5',
        decimals: 0,
        number: '5488 •••• •••• 3170',
        valid: '08/31',
        cvv: '729',
        perk: 'Acabamento escovado metálico e o dobro de velocidade no Loop.'
      },
      {
        id: 'prime',
        name: 'Prime',
        tierTag: 'prime',
        finish: 'kcard--prime',
        chip: 'kelvi-chip-silver',
        rate: 2.5,
        rateLabel: 'R$ 2,50',
        decimals: 2,
        number: '5519 •••• •••• 6804',
        valid: '11/31',
        cvv: '504',
        perk: 'Salas VIP, proteção de compra e atendimento exclusivo no app.'
      },
      {
        id: 'win',
        name: 'Win',
        tierTag: 'win',
        finish: 'kcard--win',
        chip: 'kelvi-chip-silver',
        rate: 2,
        rateLabel: 'R$ 2',
        decimals: 0,
        number: '5594 •••• •••• 8821',
        valid: '12/31',
        cvv: '912',
        perk: 'Pontuação máxima no Loop, salas VIP ilimitadas e assessoria dedicada.'
      }
    ],

    chapters: [
      {
        num: '01',
        lines: ['Conta fácil,', 'rápida e gratuita'],
        copy: 'Pix, boletos, rendimento automático e transferências direto do celular, sem passar numa agência.'
      },
      {
        num: '02',
        lines: ['Sua vida', 'global é Inter'],
        copy: 'Conta em dólar, sem taxa de abertura e com cartão aceito no mundo todo.'
      },
      {
        num: '03',
        lines: ['Compras que', 'voltam pra você'],
        copy: 'As melhores marcas com muito cashback direto na sua conta, dentro do app.'
      }
    ],

    floatingPills: [
      { chapter: 0, side: 'left', fx: -1, icon: 'ic-receive', label: 'Pix recebido', value: '+ R$ 200,00', positive: true },
      { chapter: 0, side: 'right', fx: 1, icon: 'ic-pay', label: 'Boleto pago', value: 'R$ 89,90', positive: false },
      { chapter: 1, side: 'left', fx: -1, icon: 'ic-globe', label: 'Conta em dólar', value: 'US$ 1.250,00', positive: false },
      { chapter: 1, side: 'right', fx: 1, icon: 'ic-check', label: 'Compra aprovada', value: 'Nova York', positive: false },
      { chapter: 2, side: 'left', fx: -1, icon: 'ic-bag', label: 'Cashback recebido', value: '+ R$ 38,40', positive: true },
      { chapter: 2, side: 'right', fx: 1, icon: 'ic-check', label: 'Pedido confirmado', value: 'Inter Shop', positive: false }
    ],

    koraCapabilities: [
      { icon: 'ic-chat', title: 'Pix pela conversa' },
      { icon: 'ic-card', title: 'Parcelar compras no cartão' },
      { icon: 'ic-chart', title: 'Reinvestir com resgate automático' },
      { icon: 'ic-statement', title: 'Analisar extrato e fatura' }
    ],

    koraDemo: {
      greeting: 'Olá! Eu sou a Seven. Em que posso ajudar?',
      prompt: 'Faz um Pix de R$ 50 pra Marina',
      steps: [
        'Entendi o pedido',
        'Conferindo o saldo',
        'Preparando o Pix'
      ],
      recipient: 'Marina Souza',
      institution: 'Banco Inter',
      amount: 'R$ 50,00'
    },

    dbmServices: [
      {
        id: 1,
        num: '1',
        title: 'PIX E CONTA DIGITAL',
        description: 'Pix em segundos, boletos, rendimento automático e conta 100% gratuita direto no celular.',
        icon: 'ic-transfer',
        modal: 'cards'
      },
      {
        id: 2,
        num: '2',
        title: 'GLOBAL ACCOUNT',
        description: 'Conta em dólar sem taxa de abertura, câmbio comercial e cartão aceito no mundo inteiro.',
        icon: 'ic-globe',
        modal: 'cards'
      },
      {
        id: 3,
        num: '3',
        title: 'INTER SHOP E LOOP',
        description: 'As maiores lojas com cashback direto na conta e pontos Loop que viram dinheiro real.',
        icon: 'ic-bag',
        modal: 'download'
      }
    ],

    dbmProcess: [
      {
        id: 1,
        number: '01.',
        title: 'ABRA SUA<br>CONTA GRÁTIS',
        description: 'Baixe o Super App Inter e ative sua conta digital em poucos minutos, sem filas nem taxas.',
        tint: 'peach',
        top: 52,
        rotate: -3.08
      },
      {
        id: 2,
        number: '02.',
        title: 'RECEBA SEU<br>CARTÃO KELVI',
        description: 'Comece usando o cartão virtual na hora e receba seu Inter sem anuidade direto em casa.',
        tint: 'apricot',
        top: 80,
        rotate: -1.21
      },
      {
        id: 3,
        number: '03.',
        title: 'RESOLVA TUDO<br>EM UM SÓ APP',
        description: 'Pix, investimentos, Global Account em dólar e compras com cashback integrados na mesma tela.',
        tint: 'sand',
        top: 116,
        rotate: -4.40
      },
      {
        id: 4,
        number: '04.',
        title: 'GANHE PONTOS<br>NO LOOP',
        description: 'Cada compra no crédito acumula pontos para trocar por dinheiro na conta, milhas ou desconto.',
        tint: 'amber',
        top: 142,
        rotate: 6.32
      }
    ],

    dbmStories: [
      {
        id: 1,
        num: '01',
        name: 'MARINA S.',
        role: 'Cliente Inter Prime · São Paulo',
        excerpt: 'TROQUEI TRÊS APLICATIVOS PELO SUPER APP INTER E HOJE FAÇO PIX, INVESTIMENTOS E COMPRAS COM CASHBACK...',
        fullText: 'Troquei três aplicativos de banco pelo Super App Inter e simplifiquei toda minha rotina financeira. Hoje pago boletos, invisto no Meu Porquinho, acumulo pontos no Loop todo mês e ainda recebo cashback direto na conta pelo Inter Shop.',
        highlight: 'R$ 1.420 economizados em tarifas e cashback no último ano'
      },
      {
        id: 2,
        num: '02',
        name: 'RAFAEL M.',
        role: 'Global Account · Belo Horizonte',
        excerpt: 'USEI A GLOBAL ACCOUNT NA MINHA VIAGEM AOS EUA COM CÂMBIO COMERCIAL NA HORA E CARTÃO ACEITO EM...',
        fullText: 'Usei a Global Account em toda a minha viagem pelos Estados Unidos. Converti reais para dólar direto pelo app em segundos, paguei com o cartão de débito internacional sem surpresas na fatura e acompanhei cada gasto em tempo real.',
        highlight: 'Economia média de 6% em compras internacionais'
      },
      {
        id: 3,
        num: '03',
        name: 'CAMILA R.',
        role: 'Inter Shop & Loop · Curitiba',
        excerpt: 'MINHAS COMPRAS NO INTER SHOP VOLTAM EM DINHEIRO REAL NA CONTA E OS PONTOS DO LOOP ABATEM MINHA...',
        fullText: 'Antes de comprar qualquer eletrônico ou passagem, passo pelo Inter Shop. O cashback cai rápido na conta e os pontos do cartão Inter no programa Loop viram desconto direto na fatura sem burocracia.',
        highlight: '10% de cashback médio em compras recorrentes'
      },
      {
        id: 4,
        num: '04',
        name: 'LUCAS F.',
        role: 'Investimentos · Rio de Janeiro',
        excerpt: 'COMECEI A INVESTIR PELO CELULAR COM RESGATE IMEDIATO E HOJE ACOMPANHO TODA MINHA CARTEIRA EM...',
        fullText: 'Comecei guardando minha reserva com liquidez diária direto no app e fui diversificando para renda fixa e ações sem pagar corretagem. A clareza dos gráficos e a facilidade para resgatar fazem toda a diferença.',
        highlight: 'Carteira completa sem taxa de corretagem'
      },
      {
        id: 5,
        num: '05',
        name: 'BEATRIZ L.',
        role: 'Conta PJ & PF · Florianópolis',
        excerpt: 'GERENCIO MINHA EMPRESA E MINHA CONTA PESSOAL NO MESMO SUPER APP COM PIX GRATUITO E BOLETOS...',
        fullText: 'Como empreendedora, poder alternar entre minha conta pessoal e a Conta PJ gratuita no mesmo aplicativo economiza horas toda semana. Emissão de boletos, Pix e cartão empresarial funcionam sem mensalidade.',
        highlight: 'Zero tarifa de manutenção na PF e na PJ'
      },
      {
        id: 6,
        num: '06',
        name: 'THIAGO A.',
        role: 'Cartão Inter Win · Porto Alegre',
        excerpt: 'SALAS VIP ILIMITADAS, PONTUAÇÃO TURBINADA NO LOOP E ATENDIMENTO RÁPIDO QUANDO EU MAIS PRECISO...',
        fullText: 'Viajo a trabalho quase toda semana e o Inter Win elevou completamente minha experiência. Acesso a salas VIP sem dor de cabeça, pontuação acelerada no Loop e suporte ágil direto pelo app.',
        highlight: '1 ponto no Loop a cada R$ 2 gastos no crédito'
      }
    ],

    dbmPlans: [
      {
        id: 'digital',
        name: 'CONTA DIGITAL',
        prefix: 'tarifa mensal',
        metric: 'R$ 0',
        description: 'Pix ilimitado, boletos gratuitos e cartão Inter sem anuidade.',
        saving: '100% digital e gratuita',
        cta: 'ABRIR CONTA',
        modal: 'cards',
        popular: false
      },
      {
        id: 'global',
        name: 'GLOBAL ACCOUNT',
        prefix: 'abertura em dólar',
        metric: 'US$ 0',
        description: 'Saldo em dólar, câmbio comercial e cartão aceito no mundo todo.',
        saving: 'sem taxa de manutenção',
        cta: 'ATIVAR GLOBAL',
        modal: 'cards',
        popular: false
      },
      {
        id: 'loop',
        name: 'INTER PRIME & WIN',
        prefix: 'pontos no loop',
        metric: 'ATÉ 5X',
        description: 'Mais velocidade no Loop, salas VIP e benefícios exclusivos.',
        saving: 'pontos viram dinheiro',
        cta: 'ESCOLHER CARTÃO',
        modal: 'cards',
        popular: true,
        badge: 'MAIS ESCOLHIDO'
      }
    ],

    sotyPrompts: [
      {
        id: 'pix',
        label: 'Faz um Pix de R$ 50 pra Marina',
        status: 'PIX PREPARADO EM 0,2S',
        detail: 'Marina Souza · Banco Inter · Saldo conferido · Aguardando seu ok.',
        metric: 'R$ 50,00'
      },
      {
        id: 'cdb',
        label: 'Reinvestir saldo no CDB 102% CDI',
        status: 'SIMULAÇÃO CONCLUÍDA',
        detail: 'Resgate diário · Proteção FGC · Rendimento automático direto na conta.',
        metric: '102% CDI'
      },
      {
        id: 'global',
        label: 'Converter R$ 1.500 para Global Account',
        status: 'CÂMBIO COMERCIAL ATIVO',
        detail: 'Crédito instantâneo em dólar no seu cartão internacional KELVI.',
        metric: 'US$ 294,10'
      },
      {
        id: 'fatura',
        label: 'Resumir gastos da fatura de dezembro',
        status: 'EXTRATO ANALISADO',
        detail: '42 lançamentos organizados · +1.480 pontos Loop acumulados no mês.',
        metric: '+1.480 PTS'
      }
    ],

    sotyGridCards: [
      { id: 'pix', title: 'Pix por voz', tag: '0,2s', col: 0, desc: 'Envie, agende ou divida pagamentos conversando com a Seven.' },
      { id: 'card', title: 'Cartão KELVI', tag: 'R$ 0', col: 1, desc: 'Crédito e débito sem anuidade com controle instantâneo no app.' },
      { id: 'global', title: 'Global Account', tag: 'USD', col: 2, desc: 'Conta americana em dólar com câmbio comercial na hora.' },
      { id: 'shop', title: 'Inter Shop', tag: '+12%', col: 3, desc: 'Cashback direto na sua conta nas maiores marcas do Brasil.' },
      { id: 'loop', title: 'Programa Loop', tag: '5X', col: 0, desc: 'Pontos que viram dinheiro na conta, milhas ou desconto na fatura.' },
      { id: 'porquinho', title: 'Meu Porquinho', tag: 'CDI', col: 1, desc: 'Guarde metas a partir de R$ 1 com liquidez diária automática.' },
      { id: 'invest', title: 'Investimentos', tag: '0% taxa', col: 2, desc: 'Renda fixa, ações no Brasil e nos EUA sem corretagem.' },
      { id: 'seven', title: 'Seven 24h', tag: 'IA', col: 3, desc: 'Mais de 180 serviços executados com sua aprovação em um toque.' }
    ],

    sotyFanCards: [
      { id: 'pix', title: 'Pix 0s', metric: '+ R$ 1.250', sub: 'Transferência instantânea', tone: 'orange', angle: -21, lift: 56 },
      { id: 'global', title: 'Global', metric: 'US$ 1.250', sub: 'Dólar sem fronteiras', tone: 'petrol', angle: -14, lift: 28 },
      { id: 'shop', title: 'Inter Shop', metric: '12% OFF', sub: 'Cashback na conta', tone: 'amber', angle: -7, lift: 10 },
      { id: 'card', title: 'KELVI', metric: 'INTER GOLD', sub: 'Anuidade zero', tone: 'obsidian', angle: 0, lift: 0 },
      { id: 'loop', title: 'Loop', metric: '4.850 pts', sub: 'Troque por dinheiro', tone: 'cream', angle: 7, lift: 10 },
      { id: 'invest', title: 'Investir', metric: '102% CDI', sub: 'Resgate imediato', tone: 'charcoal', angle: 14, lift: 28 },
      { id: 'seven', title: 'Seven IA', metric: '180+ ações', sub: 'Você pede, ela faz', tone: 'magenta', angle: 21, lift: 56 }
    ]
  };
})(window);
