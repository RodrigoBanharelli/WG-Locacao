/* ============================================================
   DADOS.JS — Lista completa de equipamentos disponíveis para locação
   Cada item tem: nome, categoria, descrição, seed (imagem) e specs.
   Este arquivo é carregado antes dos outros scripts JS.
   WG Locação de Máquinas e Equipamentos
   ============================================================ */

var equipamentos = [

  /* ── 6 EQUIPAMENTOS PRINCIPAIS (exibidos por padrão na home) ── */

  {
    nome: 'Alisadora de Piso',
    cat:  'Acabamento',
    desc: 'Equipamento profissional para acabamento e nivelamento de pisos de concreto recém-lançados. Garante superfície lisa e uniforme com alta produtividade.',
    seed: 'alisadora',
    specs: [
      { l: 'Diâmetro da Alisadora', v: '960 mm' },
      { l: 'Rotação',               v: '60–140 RPM' },
      { l: 'Ângulo da Lâmina',      v: '0–15°' },
      { l: 'Potência',              v: 'Motor 5.5 HP, 6.5 HP ou 9.0 HP' },
      { l: 'Dimensões',             v: '104 × 104 × 76 cm' },
      { l: 'Peso',                  v: '98 kg' }
    ]
  },

  {
    nome: 'Betoneira 400L',
    cat:  'Concreto',
    desc: 'Betoneira de alta capacidade para mistura eficiente de concreto, argamassa e outros materiais. Ideal para obras de médio e grande porte.',
    seed: 'betoneira',
    specs: [
      { l: 'Capacidade do Tambor', v: '400 litros' },
      { l: 'Capacidade de Carga',  v: '250 kg' },
      { l: 'Motor',                v: '2 HP / Trifásico 220V' },
      { l: 'Rotação do Tambor',    v: '28 RPM' },
      { l: 'Peso',                 v: '250 kg' },
      { l: 'Rodas de transporte',  v: 'Sim' }
    ]
  },

  {
    nome: 'Compactador de Solo',
    cat:  'Terraplenagem',
    desc: 'Compactador tipo sapo (soquete) para compactação de solos coesivos e granulares em valas, fundações e sub-bases de pavimentos.',
    seed: 'compactador',
    specs: [
      { l: 'Motor',                    v: '4 HP a Gasolina' },
      { l: 'Força de Impacto',         v: '12–15 kN' },
      { l: 'Frequência de Impacto',    v: '580–640 golpes/min' },
      { l: 'Largura de Placa',         v: '280 mm' },
      { l: 'Profundidade de Compactação', v: 'até 60 cm' },
      { l: 'Peso',                     v: '68 kg' }
    ]
  },

  {
    nome: 'Gerador de Energia',
    cat:  'Energia',
    desc: 'Gerador a diesel para fornecimento de energia elétrica em canteiros isolados, obras sem infraestrutura elétrica e eventos ao ar livre.',
    seed: 'gerador',
    specs: [
      { l: 'Potência',         v: '8,5 kVA' },
      { l: 'Combustível',      v: 'Diesel' },
      { l: 'Tensão de Saída',  v: '127V / 220V' },
      { l: 'Frequência',       v: '60 Hz' },
      { l: 'Tanque',           v: '15 litros' },
      { l: 'Autonomia aprox.', v: '8 horas (carga plena)' }
    ]
  },

  {
    nome: 'Andaimes Tubulares',
    cat:  'Estrutura',
    desc: 'Andaimes metálicos modulares para trabalho em altura com segurança e versatilidade. Disponíveis em diversas alturas e configurações.',
    seed: 'andaime',
    specs: [
      { l: 'Material',           v: 'Aço galvanizado' },
      { l: 'Largura do Painel',  v: '1,09 m' },
      { l: 'Altura por Módulo',  v: '2,00 m' },
      { l: 'Carga máx. por m²',  v: '200 kg' },
      { l: 'Peças incluídas',    v: 'Travessas, Rodapés, Escoras' },
      { l: 'Locação',            v: 'Por módulo / por metro' }
    ]
  },

  {
    nome: 'Martelo Rompedor',
    cat:  'Demolição',
    desc: 'Rompedor elétrico de alto impacto para demolição de concreto, alvenaria e asfalto. Indispensável em obras de reforma e demolição controlada.',
    seed: 'rompedor',
    specs: [
      { l: 'Potência',              v: '1.700 W' },
      { l: 'Energia de Impacto',    v: '45 J' },
      { l: 'Frequência de Impacto', v: '900–1.450 bpm' },
      { l: 'Encaixe',               v: 'SDS-Max (Hexagonal 28 mm)' },
      { l: 'Peso',                  v: '16 kg' },
      { l: 'Marca',                 v: 'Bosch / Makita' }
    ]
  },

  /* ── DEMAIS EQUIPAMENTOS (exibidos ao clicar "Ver todos") ── */

  {
    nome: 'Acionador a Gasolina',
    cat:  'Motor',
    desc: 'Motor a gasolina para acionamento de equipamentos em locais sem rede elétrica.',
    seed: 'acionador',
    specs: [
      { l: 'Potência',    v: '5.5 HP' },
      { l: 'Combustível', v: 'Gasolina' },
      { l: 'Cilindrada',  v: '163 cc' },
      { l: 'Torque máx.', v: '10 Nm' },
      { l: 'Partida',     v: 'Manual (Recoil)' },
      { l: 'Peso',        v: '15 kg' }
    ]
  },

  {
    nome: 'Bombas Lameiras',
    cat:  'Bombeamento',
    desc: 'Para bombeamento de água com presença de sólidos, lama e partículas.',
    seed: 'bombalameira',
    specs: [
      { l: 'Vazão máx.',           v: '600 L/min' },
      { l: 'Altura manométrica',   v: 'até 15 m' },
      { l: 'Diâmetro do sólido',   v: 'até 30 mm' },
      { l: 'Acionamento',          v: 'Elétrico 220V' },
      { l: 'Potência',             v: '3 CV' },
      { l: 'Peso',                 v: '32 kg' }
    ]
  },

  {
    nome: 'Bombas Submersíveis',
    cat:  'Bombeamento',
    desc: 'Escoamento de água em ambientes submersos, porões e valas alagadas.',
    seed: 'bombasub',
    specs: [
      { l: 'Vazão máx.',         v: '300 L/min' },
      { l: 'Altura manométrica', v: 'até 10 m' },
      { l: 'Potência',           v: '1 CV' },
      { l: 'Tensão',             v: '220V Monofásico' },
      { l: 'Profundidade máx.',  v: '10 m' },
      { l: 'Peso',               v: '8 kg' }
    ]
  },

  {
    nome: 'Compressor de Pintura',
    cat:  'Pintura',
    desc: 'Pintura profissional com acabamento uniforme em grandes áreas.',
    seed: 'compressor',
    specs: [
      { l: 'Vazão de Ar',    v: '115 L/min' },
      { l: 'Pressão máx.',   v: '8 bar' },
      { l: 'Reservatório',   v: '50 litros' },
      { l: 'Motor',          v: '2 HP / 220V' },
      { l: 'Nível de ruído', v: '80 dB' },
      { l: 'Peso',           v: '36 kg' }
    ]
  },

  {
    nome: 'Cortador de Piso/Asfalto',
    cat:  'Corte',
    desc: 'Cortes precisos em piso cerâmico, porcelanato, mármore e asfalto.',
    seed: 'cortador',
    specs: [
      { l: 'Potência',          v: '5.5 HP a Gasolina' },
      { l: 'Disco',             v: 'até 350 mm (14")' },
      { l: 'Profundidade máx.', v: '120 mm' },
      { l: 'Largura de corte',  v: '3 mm' },
      { l: 'Peso',              v: '65 kg' },
      { l: 'Sistema de água',   v: 'Sim (resfriamento)' }
    ]
  },

  {
    nome: 'Esmerilhadeira',
    cat:  'Ferramentas',
    desc: 'Desbaste e polimento de metais, concreto e pedras.',
    seed: 'esmeril',
    specs: [
      { l: 'Potência',          v: '2.200 W' },
      { l: 'Disco',             v: '230 mm (9")' },
      { l: 'Rotação em vazio',  v: '6.500 RPM' },
      { l: 'Peso',              v: '5,5 kg' },
      { l: 'Partida suave',     v: 'Sim' },
      { l: 'Proteção antirrebote', v: 'Sim' }
    ]
  },

  {
    nome: 'Furadeira de Impacto',
    cat:  'Ferramentas',
    desc: 'Perfuração em concreto, alvenaria, madeira e metais.',
    seed: 'furadeira',
    specs: [
      { l: 'Potência',       v: '850 W' },
      { l: 'Mandril',        v: '13 mm' },
      { l: 'Rotação máx.',   v: '3.000 RPM' },
      { l: 'Batidas/min',    v: 'até 48.000' },
      { l: 'Peso',           v: '2,2 kg' },
      { l: 'Marca',          v: 'Bosch / DeWalt' }
    ]
  },

  {
    nome: 'Guincho de Alavanca',
    cat:  'Lançamento',
    desc: 'Movimentação horizontal e vertical de cargas com sistema de alavanca.',
    seed: 'guinchoalav',
    specs: [
      { l: 'Capacidade',              v: '1,5 toneladas' },
      { l: 'Comprimento do Cabo',     v: '3 metros' },
      { l: 'Velocidade de içamento',  v: 'Manual' },
      { l: 'Material',                v: 'Aço tratado' },
      { l: 'Peso',                    v: '5 kg' }
    ]
  },

  {
    nome: 'Guincho de Coluna',
    cat:  'Lançamento',
    desc: 'Lançamento vertical de materiais entre pavimentos de obra.',
    seed: 'guinhocol',
    specs: [
      { l: 'Capacidade',         v: '200 kg' },
      { l: 'Altura de içamento', v: 'até 30 m' },
      { l: 'Motor',              v: '0.75 HP / 220V' },
      { l: 'Velocidade',         v: '25 m/min' },
      { l: 'Diâmetro do Cabo',   v: '5 mm' },
      { l: 'Peso',               v: '85 kg' }
    ]
  },

  {
    nome: 'Lixadeira Angular',
    cat:  'Ferramentas',
    desc: 'Lixamento de superfícies diversas: metal, madeira e alvenaria.',
    seed: 'lixadeira',
    specs: [
      { l: 'Potência',         v: '1.400 W' },
      { l: 'Disco',            v: '180 mm (7")' },
      { l: 'Rotação em vazio', v: '8.500 RPM' },
      { l: 'Peso',             v: '3,8 kg' }
    ]
  },

  {
    nome: 'Lixadeira de Piso',
    cat:  'Acabamento',
    desc: 'Lixamento e polimento de pisos de madeira, cimento e pedra.',
    seed: 'lixpiso',
    specs: [
      { l: 'Potência',           v: '2.200 W' },
      { l: 'Largura de trabalho', v: '300 mm' },
      { l: 'Rotação',            v: '1.000 RPM' },
      { l: 'Peso',               v: '34 kg' },
      { l: 'Coleta de pó',       v: 'Saco coletivo 30L' }
    ]
  },

  {
    nome: 'Mangote de Imersão',
    cat:  'Concreto',
    desc: 'Adensamento do concreto durante a concretagem para eliminar bolhas de ar.',
    seed: 'mangote',
    specs: [
      { l: 'Diâmetro do Mangote',   v: '38 mm ou 50 mm' },
      { l: 'Frequência de vibração', v: '12.000 VPM' },
      { l: 'Comprimento',            v: '3 m / 5 m' },
      { l: 'Potência do motor',      v: '1.5 HP' },
      { l: 'Raio de ação',           v: '40–50 cm' }
    ]
  },

  {
    nome: 'Máquina de Lavar',
    cat:  'Limpeza',
    desc: 'Limpeza a alta pressão de equipamentos, veículos e superfícies.',
    seed: 'lavadora',
    specs: [
      { l: 'Pressão máx.',      v: '150 bar' },
      { l: 'Vazão',             v: '8 L/min' },
      { l: 'Potência',          v: '2.200 W' },
      { l: 'Temperatura máx.',  v: 'Água fria' },
      { l: 'Peso',              v: '12 kg' }
    ]
  },

  {
    nome: 'Martelo Perfurador',
    cat:  'Ferramentas',
    desc: 'Perfuração em concreto e alvenaria com menor esforço e maior precisão.',
    seed: 'perfurador',
    specs: [
      { l: 'Potência',         v: '900 W' },
      { l: 'Energia de Impacto', v: '3.2 J' },
      { l: 'Frequência',       v: '4.000 bpm' },
      { l: 'Encaixe',          v: 'SDS-Plus' },
      { l: 'Peso',             v: '3.6 kg' }
    ]
  },

  {
    nome: 'Motor Vibrador',
    cat:  'Concreto',
    desc: 'Vibração do concreto para maior resistência e compactação.',
    seed: 'vibrador',
    specs: [
      { l: 'Potência',      v: '1.5 HP / 220V' },
      { l: 'Frequência',    v: '12.000 VPM' },
      { l: 'Tensão',        v: '220V Monofásico' },
      { l: 'Peso do Motor', v: '5 kg' }
    ]
  },

  {
    nome: 'Placa Vibratória',
    cat:  'Terraplenagem',
    desc: 'Compactação de solos granulares, brita e sub-base em grandes áreas.',
    seed: 'placa',
    specs: [
      { l: 'Motor',               v: '6.5 HP a Gasolina' },
      { l: 'Força de compactação', v: '18 kN' },
      { l: 'Frequência',          v: '90 Hz' },
      { l: 'Largura da placa',    v: '500 mm' },
      { l: 'Velocidade de avanço', v: '25 m/min' },
      { l: 'Peso',                v: '115 kg' }
    ]
  },

  {
    nome: 'Rompedor Pneumático',
    cat:  'Demolição',
    desc: 'Demolição pesada de estruturas de concreto e rocha.',
    seed: 'rompedores',
    specs: [
      { l: 'Pressão de trabalho', v: '6–7 bar' },
      { l: 'Consumo de Ar',       v: '35 L/s' },
      { l: 'Peso',                v: '28 kg' },
      { l: 'Encaixe',             v: 'Hexagonal 28 mm' },
      { l: 'Energia de impacto',  v: '65 J' }
    ]
  },

  {
    nome: 'Serra Circular',
    cat:  'Corte',
    desc: 'Cortes precisos em madeira, compensado e materiais de obra.',
    seed: 'serracir',
    specs: [
      { l: 'Potência',                 v: '1.800 W' },
      { l: 'Disco',                    v: '185 mm (7.1/4")' },
      { l: 'Profundidade de corte 90°', v: '66 mm' },
      { l: 'Rotação em vazio',         v: '5.500 RPM' },
      { l: 'Peso',                     v: '4,2 kg' }
    ]
  },

  {
    nome: 'Serra Mármore',
    cat:  'Corte',
    desc: 'Corte de cerâmica, porcelanato, mármore e granito.',
    seed: 'serramar',
    specs: [
      { l: 'Potência',              v: '1.300 W' },
      { l: 'Disco',                 v: '110 mm' },
      { l: 'Profundidade de corte', v: '34 mm' },
      { l: 'Rotação em vazio',      v: '11.000 RPM' },
      { l: 'Peso',                  v: '2,1 kg' }
    ]
  },

  {
    nome: 'Talha de Alavanca',
    cat:  'Lançamento',
    desc: 'Elevação e movimentação de cargas pesadas em posição horizontal ou vertical.',
    seed: 'talha',
    specs: [
      { l: 'Capacidade',          v: '3 toneladas' },
      { l: 'Comprimento do Cabo', v: '3 metros' },
      { l: 'Peso',                v: '12 kg' },
      { l: 'Material',            v: 'Aço forjado' },
      { l: 'Norma',               v: 'NBR 8777' }
    ]
  }

];
