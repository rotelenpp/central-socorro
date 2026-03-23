const SOS_DATA = {
  filiais: [
    { id: "campo-grande", nome: "Campo Grande" },
    { id: "aquidauana", nome: "Aquidauana" },
    { id: "corumba", nome: "Corumbá" },
    { id: "coxim", nome: "Coxim" }
  ],
  ocorrenciasPadrao: [
    {
      id: "assalto-unidade",
      titulo: "Assalto à Unidade",
      passos: [
        "Priorize sua segurança e de terceiros. Não reaja.",
        "Acione imediatamente a polícia pelo 190 quando estiver em local seguro.",
        "Informe a Central de Socorro com local, horário e situação atual.",
        "Preserve evidências e aguarde orientações da gestão."
      ]
    },
    {
      id: "incendio",
      titulo: "Incêndio",
      passos: [
        "Interrompa a operação e afaste-se da área de risco.",
        "Acione o Corpo de Bombeiros pelo 193.",
        "Use extintor somente se houver segurança e treinamento.",
        "Comunique a Central de Socorro com localização exata e gravidade."
      ]
    },
    {
      id: "bloqueio-via",
      titulo: "Bloqueio da Via",
      passos: [
        "Pare em local seguro e sinalize conforme normas de trânsito.",
        "Evite discussão ou confronto em manifestações.",
        "Compartilhe posição em tempo real com a Central de Socorro.",
        "Aguarde rota alternativa e autorização para seguir viagem."
      ]
    },
    {
      id: "acidente-rota",
      titulo: "Acidente em Rota",
      passos: [
        "Sinalize a via e avalie riscos de novos acidentes.",
        "Acione socorro médico pelo 192 e polícia rodoviária quando necessário.",
        "Não mova vítimas em estado grave, salvo risco iminente.",
        "Comunique a Central de Socorro com fotos e descrição objetiva."
      ]
    },
    {
      id: "atolamento",
      titulo: "Atolamento",
      passos: [
        "Pare tentativas de arrancada para evitar piora.",
        "Sinalize o local e mantenha distância de áreas instáveis.",
        "Envie localização para equipe de apoio e aguarde reboque.",
        "Não aceite ajuda de terceiros sem validação da Central."
      ]
    }
  ],
  ocorrenciasPorFilial: {
    "campo-grande": [
      {
        id: "corte-energia-eletrica",
        titulo: "Corte de Energia Elétrica",
        passos: [
          "Verificar se a falha é geral ou restrita à unidade.",
          "Após a queda de energia, o gerador é acionado automaticamente em até 30 segundos.",
          "O Gestor de Manutenção ou colaborador designado deve acompanhar o acionamento e confirmar o restabelecimento da energia em todos os setores essenciais (faturamento, roteirização, câmaras frias, sistemas de TI, etc.).",
          "Registrar o horário de acionamento e desligamento, além de monitorar continuamente o funcionamento do equipamento enquanto estiver em operação.",
          "Monitorar nível de combustível, ruídos, vibrações, temperatura e alarmes do gerador.",
          "Em caso de anomalias, interromper o uso e comunicar imediatamente o Gestor de Manutenção.",
          "Se a operação em modo gerador ultrapassar 2 horas, registrar o consumo de combustível e estimar a autonomia restante."
        ],
        contatos: [
          { nome: "Energisa", telefone: "0800 510 0116", foto: "" },
          { nome: "Eduardo", telefone: "(067) 99604-7985", foto: "" }
        ]
      },
      {
        id: "queda-sistema-ti",
        titulo: "Queda de Sistema (TI)",
        passos: [
          "Situação atual: três links de internet (Vivo, Oi, BrDigital) instalados com redundância física.",
          "Monitorar continuamente estabilidade e latência dos três links.",
          "Manter registro atualizado dos contatos de suporte técnico das operadoras.",
          "Testar periodicamente a troca automática/manual entre links e documentar resultados.",
          "Registrar tempos de indisponibilidade por provedor para avaliação de SLA."
        ],
        contatos: [
          { nome: "Flávio", telefone: "(067) 99645-2440", foto: "" },
          { nome: "Afrânio", telefone: "(067) 99202-7514", foto: "" }
        ]
      },
      {
        id: "atolamento-em-rota",
        titulo: "Atolamento em Rota",
        passos: [
          "Acionar o Supervisor de Frota imediatamente para registrar o evento e avaliar a necessidade de resgate.",
          "Acionar o Supervisor de Distribuição, informando o ponto exato, condições da via e tipo de veículo envolvido.",
          "Acionar o Tratorista responsável pelo apoio operacional, por meio do QR Code de contingência disponível no caminhão.",
          "Permanecer no local em segurança, sinalizando adequadamente a via para evitar acidentes.",
          "Não tentar desatolar o veículo sem apoio técnico, evitando danos mecânicos ou riscos aos colaboradores."
        ],
        contatos: [
          { nome: "Lucas", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99693-5940", foto: "" }
        ]
      },
      {
        id: "greves-externas",
        titulo: "Greves Externas",
        passos: [
          "Confirmar oficialmente a paralisação por meio de fontes confiáveis (sindicatos, órgãos municipais, imprensa).",
          "Acionar o Gestor da Unidade e formalizar o início do Plano de Retomada.",
          "Comunicar colaboradores via grupos internos e aplicativos corporativos.",
          "Levantar os colaboradores que dependem exclusivamente de transporte público.",
          "Identificar equipes essenciais para manter operação mínima (ex.: apoio logístico, distribuição, controle de estoque).",
          "Reorganizar escalas temporárias, priorizando quem possui condução própria, mora próximo ou tem possibilidade de carona."
        ],
        contatos: [
          { nome: "Lucas", telefone: "(067) 99693-5940", foto: "" },
          { nome: "Júlio", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Rodnei", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "temporal-ventos-fortes",
        titulo: "Temporal / Ventos Fortes",
        passos: [
          "Suspender imediatamente atividades externas e de carregamento em áreas descobertas.",
          "Recolher a frota e estacionar veículos em áreas cobertas ou protegidas, sempre que possível.",
          "Desligar equipamentos elétricos e eletrônicos não essenciais para evitar danos por surtos elétricos.",
          "O Gestor de Manutenção deve inspecionar visualmente telhados, calhas e estruturas vulneráveis, garantindo que não haja risco de colapso.",
          "Caso haja risco iminente ou danos visíveis, acionar a equipe de manutenção predial e, se necessário, o Corpo de Bombeiros.",
          "Comunicar o GOD e demais áreas envolvidas (Segurança, Frota e Operações) sobre o status da unidade e as medidas adotadas."
        ],
        contatos: [
          { nome: "Eduardo", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99844-8848", foto: "" }
        ]
      },
      {
        id: "interdicao-das-vias",
        titulo: "Interdição das Vias",
        passos: [
          "Acionar o gestor de logística e transporte para avaliação da extensão e impacto da interdição.",
          "Consultar fontes oficiais (órgãos de trânsito, prefeituras, DER, PRF) para confirmação e previsão de liberação da via.",
          "Acionar plano alternativo de rotas conforme mapeamento prévio (rotas secundárias e desvios autorizados).",
          "Registrar o evento e comunicar o cliente e áreas internas sobre possíveis atrasos ou ajustes de horário.",
          "Avaliar custos adicionais de deslocamento, como pedágios, consumo e horas extras.",
          "Comunicar imediatamente o GOD, Logística e Qualidade sobre quaisquer falhas que possam afetar o produto ou a operação."
        ],
        contatos: [
          { nome: "Rodnei", telefone: "(067) 99693-5940", foto: "" },
          { nome: "Lucas", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "fechamento-de-rotas",
        titulo: "Fechamento de Rotas",
        passos: [
          "Acionar imediatamente o Gestor de Logística e o Supervisor de Frota para avaliação do bloqueio.",
          "Consultar fontes oficiais e canais de monitoramento rodoviário (PRF, DER, mídias locais) para confirmação e previsão de liberação.",
          "Interromper temporariamente as saídas de veículos em direção à rota bloqueada até análise de segurança.",
          "Ativar plano de rotas alternativas previamente mapeadas, priorizando vias seguras e viáveis.",
          "Comunicar clientes e unidades afetadas sobre o impacto no tempo de entrega e possíveis reprogramações.",
          "Avaliar a necessidade de acionar o plano de estoque de segurança, conforme demanda e criticidade dos produtos.",
          "Registrar o evento no sistema interno de contingência, descrevendo impactos e medidas adotadas."
        ],
        contatos: [
          { nome: "Rodnei", telefone: "(067) 99693-5940", foto: "" },
          { nome: "Lucas", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "emergencia-medica",
        titulo: "Emergência Médica",
        passos: [
          "Identificar rapidamente a gravidade da situação e garantir a segurança do local (evitar aglomerações e riscos adicionais).",
          "Acionar o colaborador treinado em primeiros socorros ou brigadista mais próximo.",
          "Prestar os primeiros socorros, sem realizar procedimentos invasivos ou que coloquem o socorrista em risco.",
          "Acionar imediatamente o serviço de emergência (SAMU - 192) ou ambulância conveniada da unidade.",
          "Comunicar o gestor imediato e o SESMT sobre a ocorrência, relatando o local, tipo de emergência e estado da vítima.",
          "Manter contato com a equipe médica até a chegada do socorro especializado, fornecendo informações sobre sinais vitais e evolução da situação."
        ],
        contatos: [
          { nome: "Jecieli", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Paulo Affonso", telefone: "(067) 99647-2489", foto: "" },
          { nome: "Rodnei", telefone: "(051) 99957-8262", foto: "" },
          { nome: "José Alfredo", telefone: "(067) 99836-2326", foto: "" }
        ]
      },
      {
        id: "roubo-distribuicao",
        titulo: "Roubo (Distribuição)",
        passos: [
          "Manter a calma e preservar a integridade física dos colaboradores.",
          "Não reagir em hipótese alguma.",
          "Após o término do evento, acionar imediatamente as autoridades policiais (190 / PRF) e registrar o boletim de ocorrência.",
          "Comunicar a Central de Monitoramento e o Gestor de Segurança do Trabalho / Frota.",
          "Acionar o rastreador do veículo via sistema de telemetria, se possível.",
          "Informar a seguradora e o gestor de risco contratado, conforme protocolo de apólice.",
          "Acionar apoio logístico e transporte de retorno seguro para o motorista e equipe e mobilizar outra equipe para o término da rota.",
          "Preservar as evidências e registros eletrônicos (GPS, câmeras, telemetria, comunicações) para investigação."
        ],
        contatos: [
          { nome: "José Alfredo", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Rodnei", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Eduardo", telefone: "(051) 99957-8262", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "incendio-em-rota",
        titulo: "Incêndio em Rota",
        passos: [
          "Interromper a rota com segurança, afastando-se da área de risco e priorizando a preservação da vida.",
          "Acionar o Corpo de Bombeiros (193) e comunicar imediatamente o Gestor de Logística e o time de Segurança do Trabalho.",
          "Ativar o rastreamento veicular e informar a localização exata do veículo ao time de monitoramento.",
          "Caso o incêndio seja em via pública próxima, buscar rotas alternativas previamente mapeadas.",
          "Preservar a carga, se possível e seguro, e manter a área isolada até autorização das autoridades.",
          "Caso o veículo seja atingido, acionar o seguro e a assistência da transportadora imediatamente."
        ],
        contatos: [
          { nome: "Bombeiros", telefone: "193", foto: "" },
          { nome: "José Alfredo", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Rodnei", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Eduardo", telefone: "(051) 99957-8262", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "ondas-calor-temperaturas-extremas",
        titulo: "Ondas de Calor / Temperaturas Extremas",
        passos: [
          "Monitorar previsões meteorológicas e emitir alerta interno em caso de previsão de temperaturas acima de 35 C.",
          "Reforçar o isolamento térmico das câmaras frias e conferir o funcionamento dos equipamentos de refrigeração.",
          "Acionar o gerador imediatamente em caso de falha elétrica para garantir a continuidade da refrigeração.",
          "Evitar abertura constante das câmaras frias, organizando as atividades em intervalos definidos.",
          "Revisar a rotina de carregamento e descarregamento, priorizando períodos com menor incidência solar.",
          "Proteger a carga contra exposição direta ao sol utilizando lonas, toldos ou abrigos temporários.",
          "Garantir condições de conforto térmico aos colaboradores: disponibilizar pontos de hidratação, ventilação adequada e pausas extras em locais sombreados.",
          "O Gestor de Manutenção deve registrar leituras de temperatura e tensão elétrica."
        ],
        contatos: [
          { nome: "Eduardo", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Rodnei", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "manifestacoes-sociais",
        titulo: "Manifestações Sociais",
        passos: [
          "Monitorar em tempo real (imprensa, redes oficiais, rádio e aplicativos de trânsito) os pontos de bloqueio e rotas impactadas.",
          "Suspender preventivamente as operações nas áreas afetadas, priorizando a segurança dos colaboradores e evitando deslocamentos para zonas de risco.",
          "Acionar o gestor de logística e segurança do trabalho para avaliar a extensão e o impacto da manifestação.",
          "Comunicar a Central de Operações e gestores regionais sobre a ocorrência e rotas comprometidas.",
          "Redirecionar os veículos em rota, orientando motoristas sobre caminhos alternativos ou pontos seguros de parada.",
          "Registrar o evento e manter contato constante com as autoridades locais (PM, PRF, Defesa Civil) para atualização sobre liberação das vias.",
          "Caso a manifestação esteja próxima da unidade operacional, adotar medidas de proteção patrimonial e pessoal: reforçar portões e acessos; suspender temporariamente o atendimento externo; manter somente equipe essencial nas dependências.",
          "Comunicar imediatamente o GOD, Logística e Qualidade sobre quaisquer falhas que possam afetar o produto ou a operação."
        ],
        contatos: [
          { nome: "Rodnei", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Eduardo", telefone: "(067) 99647-2489", foto: "" },
          { nome: "José Alfredo", telefone: "(051) 99957-8262", foto: "" }
        ]
      },
      {
        id: "assalto-a-unidade",
        titulo: "Assalto à Unidade",
        passos: [
          "Manter a calma e não reagir.",
          "Não discutir, nem fixar o olhar diretamente nos agressores.",
          "Evitar movimentos bruscos e seguir as orientações dos assaltantes.",
          "Proteger-se e proteger terceiros, mantendo distância segura.",
          "Após a saída dos assaltantes e somente quando seguro, comunicar: Polícia Militar (190), revendedores e responsável pela Segurança do Trabalho / Patrimonial."
        ],
        contatos: [
          { nome: "Polícia Militar", telefone: "190", foto: "" },
          { nome: "Jairo", telefone: "(067) 99906-4151", foto: "" },
          { nome: "Eduardo", telefone: "(067) 99604-9121", foto: "" },
          { nome: "Getro", telefone: "(067) 99604-7985", foto: "" }
        ]
      },
      {
        id: "incendio-na-unidade",
        titulo: "Incêndio na Unidade",
        passos: [
          "Acionar imediatamente o alarme de incêndio.",
          "Comunicar o Corpo de Bombeiros e autoridades competentes.",
          "Acionar a Brigada de Incêndio Interna para conter o fogo e realizar evacuação segura.",
          "Priorizar a evacuação segura de todos os colaboradores, seguindo rotas de emergência pré-definidas.",
          "Isolar áreas de risco, desligando energia elétrica, gás e outros sistemas críticos, se seguro.",
          "Não tentar apagar incêndio sem treinamento ou equipamento adequado.",
          "Designar pontos de encontro seguros para contagem de pessoas."
        ],
        contatos: [
          { nome: "Bombeiros", telefone: "193", foto: "" },
          { nome: "Getro", telefone: "(067) 99906-4151", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Jairo", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Eduardo", telefone: "(067) 99604-9121", foto: "" }
        ]
      }
    ],
    aquidauana: [
      {
        id: "corte-energia-eletrica",
        titulo: "Corte de Energia Elétrica",
        passos: [
          "Verificar se a falha é geral ou restrita à unidade.",
          "Após a queda de energia, o gerador é acionado automaticamente em até 30 segundos.",
          "O Gestor de Manutenção ou colaborador designado deve acompanhar o acionamento e confirmar o restabelecimento da energia em todos os setores essenciais (faturamento, roteirização, câmaras frias, sistemas de TI, etc.).",
          "Registrar o horário de acionamento e desligamento, além de monitorar continuamente o funcionamento do equipamento enquanto estiver em operação.",
          "Monitorar nível de combustível, ruídos, vibrações, temperatura e alarmes do gerador.",
          "Em caso de anomalias, interromper o uso e comunicar imediatamente o Gestor de Manutenção.",
          "Se a operação em modo gerador ultrapassar 2 horas, registrar o consumo de combustível e estimar a autonomia restante."
        ],
        contatos: [
          { nome: "Ana", telefone: "(067) 99803-6463", foto: "" },
          { nome: "Energisa", telefone: "0800 510 0116", foto: "" },
          { nome: "Alan", telefone: "(067) 99986-1486", foto: "" },
          { nome: "Alexandre", telefone: "(067) 99238-3962", foto: "" }
        ]
      },
      {
        id: "queda-sistema-ti",
        titulo: "Queda de Sistema (TI)",
        passos: [
          "Situação atual: três links de internet (Vivo, Oi, BrDigital) instalados com redundância física.",
          "Monitorar continuamente estabilidade e latência dos três links.",
          "Manter registro atualizado dos contatos de suporte técnico das operadoras.",
          "Testar periodicamente a troca automática/manual entre links e documentar resultados.",
          "Registrar tempos de indisponibilidade por provedor para avaliação de SLA."
        ],
        contatos: [
          { nome: "Flávio", telefone: "(067) 99645-2440", foto: "" },
          { nome: "Afrânio", telefone: "(067) 99202-7514", foto: "" }
        ]
      },
      {
        id: "atolamento-em-rota",
        titulo: "Atolamento em Rota",
        passos: [
          "Acionar o Supervisor de Frota imediatamente para registrar o evento e avaliar a necessidade de resgate.",
          "Acionar o Supervisor de Distribuição, informando o ponto exato, condições da via e tipo de veículo envolvido.",
          "Acionar o Tratorista responsável pelo apoio operacional, por meio do QR Code de contingência disponível no caminhão.",
          "Permanecer no local em segurança, sinalizando adequadamente a via para evitar acidentes.",
          "Não tentar desatolar o veículo sem apoio técnico, evitando danos mecânicos ou riscos aos colaboradores."
        ],
        contatos: [
          { nome: "Lucas", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Alexandre", telefone: "(067) 99803-6463", foto: "" },
          { nome: "Alexandre", telefone: "(067) 99693-5940", foto: "" }
        ]
      },
      {
        id: "greves-externas",
        titulo: "Greves Externas",
        passos: [
          "Confirmar oficialmente a paralisação por meio de fontes confiáveis (sindicatos, órgãos municipais, imprensa).",
          "Acionar o Gestor da Unidade e formalizar o início do Plano de Retomada.",
          "Comunicar colaboradores via grupos internos e aplicativos corporativos.",
          "Levantar os colaboradores que dependem exclusivamente de transporte público.",
          "Identificar equipes essenciais para manter operação mínima (ex.: apoio logístico, distribuição, controle de estoque).",
          "Reorganizar escalas temporárias, priorizando quem possui condução própria, mora próximo ou tem possibilidade de carona."
        ],
        contatos: [
          { nome: "Alexandre", telefone: "(067) 99693-5940", foto: "" },
          { nome: "Lucas", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" },
          { nome: "Rodnei", telefone: "(067) 99803-6463", foto: "" }
        ]
      },
      {
        id: "temporal-ventos-fortes",
        titulo: "Temporal / Ventos Fortes",
        passos: [
          "Suspender imediatamente atividades externas e de carregamento em áreas descobertas.",
          "Recolher a frota e estacionar veículos em áreas cobertas ou protegidas, sempre que possível.",
          "Desligar equipamentos elétricos e eletrônicos não essenciais para evitar danos por surtos elétricos.",
          "O Gestor de Manutenção deve inspecionar visualmente telhados, calhas e estruturas vulneráveis, garantindo que não haja risco de colapso.",
          "Caso haja risco iminente ou danos visíveis, acionar a equipe de manutenção predial e, se necessário, o Corpo de Bombeiros.",
          "Comunicar o GOD e demais áreas envolvidas (Segurança, Frota e Operações) sobre o status da unidade e as medidas adotadas."
        ],
        contatos: [
          { nome: "Eduardo", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99604-7985", foto: "" }
        ]
      },
      {
        id: "interdicao-das-vias",
        titulo: "Interdição das Vias",
        passos: [
          "Acionar o gestor de logística e transporte para avaliação da extensão e impacto da interdição.",
          "Consultar fontes oficiais (órgãos de trânsito, prefeituras, DER, PRF) para confirmação e previsão de liberação da via.",
          "Acionar plano alternativo de rotas conforme mapeamento prévio (rotas secundárias e desvios autorizados).",
          "Registrar o evento e comunicar o cliente e áreas internas sobre possíveis atrasos ou ajustes de horário.",
          "Avaliar custos adicionais de deslocamento, como pedágios, consumo e horas extras.",
          "Comunicar imediatamente o GOD, Logística e Qualidade sobre quaisquer falhas que possam afetar o produto ou a operação."
        ],
        contatos: [
          { nome: "Rodnei", telefone: "(067) 99202-8002", foto: "" },
          { nome: "Lucas", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "fechamento-de-rotas",
        titulo: "Fechamento de Rotas",
        passos: [
          "Acionar imediatamente o Gestor de Logística e o Supervisor de Frota para avaliação do bloqueio.",
          "Consultar fontes oficiais e canais de monitoramento rodoviário (PRF, DER, mídias locais) para confirmação e previsão de liberação.",
          "Interromper temporariamente as saídas de veículos em direção à rota bloqueada até análise de segurança.",
          "Ativar plano de rotas alternativas previamente mapeadas, priorizando vias seguras e viáveis.",
          "Comunicar clientes e unidades afetadas sobre o impacto no tempo de entrega e possíveis reprogramações.",
          "Avaliar a necessidade de acionar o plano de estoque de segurança, conforme demanda e criticidade dos produtos.",
          "Registrar o evento no sistema interno de contingência, descrevendo impactos e medidas adotadas."
        ],
        contatos: [
          { nome: "Rodnei", telefone: "(067) 99202-8002", foto: "" },
          { nome: "Lucas", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "emergencia-medica",
        titulo: "Emergência Médica",
        passos: [
          "Identificar rapidamente a gravidade da situação e garantir a segurança do local (evitar aglomerações e riscos adicionais).",
          "Acionar o colaborador treinado em primeiros socorros ou brigadista mais próximo.",
          "Prestar os primeiros socorros, sem realizar procedimentos invasivos ou que coloquem o socorrista em risco.",
          "Acionar imediatamente o serviço de emergência (SAMU - 192) ou ambulância conveniada da unidade.",
          "Comunicar o gestor imediato e o SESMT sobre a ocorrência, relatando o local, tipo de emergência e estado da vítima.",
          "Manter contato com a equipe médica até a chegada do socorro especializado, fornecendo informações sobre sinais vitais e evolução da situação."
        ],
        contatos: [
          { nome: "Jecieli", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Paulo Affonso", telefone: "(067) 99647-2489", foto: "" },
          { nome: "Rodnei", telefone: "(051) 99957-8262", foto: "" },
          { nome: "José Alfredo", telefone: "(067) 99836-2326", foto: "" }
        ]
      },
      {
        id: "roubo-distribuicao",
        titulo: "Roubo (Distribuição)",
        passos: [
          "Manter a calma e preservar a integridade física dos colaboradores.",
          "Não reagir em hipótese alguma.",
          "Após o término do evento, acionar imediatamente as autoridades policiais (190 / PRF) e registrar o boletim de ocorrência.",
          "Comunicar a Central de Monitoramento e o Gestor de Segurança do Trabalho / Frota.",
          "Acionar o rastreador do veículo via sistema de telemetria, se possível.",
          "Informar a seguradora e o gestor de risco contratado, conforme protocolo de apólice.",
          "Acionar apoio logístico e transporte de retorno seguro para o motorista e equipe e mobilizar outra equipe para o término da rota.",
          "Preservar as evidências e registros eletrônicos (GPS, câmeras, telemetria, comunicações) para investigação."
        ],
        contatos: [
          { nome: "José Alfredo", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Rodnei", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Eduardo", telefone: "(051) 99957-8262", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "incendio-em-rota",
        titulo: "Incêndio em Rota",
        passos: [
          "Interromper a rota com segurança, afastando-se da área de risco e priorizando a preservação da vida.",
          "Acionar o Corpo de Bombeiros (193) e comunicar imediatamente o Gestor de Logística e o time de Segurança do Trabalho.",
          "Ativar o rastreamento veicular e informar a localização exata do veículo ao time de monitoramento.",
          "Caso o incêndio seja em via pública próxima, buscar rotas alternativas previamente mapeadas.",
          "Preservar a carga, se possível e seguro, e manter a área isolada até autorização das autoridades.",
          "Caso o veículo seja atingido, acionar o seguro e a assistência da transportadora imediatamente."
        ],
        contatos: [
          { nome: "Bombeiros", telefone: "193", foto: "" },
          { nome: "José Alfredo", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Rodnei", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Eduardo", telefone: "(051) 99957-8262", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "ondas-calor-temperaturas-extremas",
        titulo: "Ondas de Calor / Temperaturas Extremas",
        passos: [
          "Monitorar previsões meteorológicas e emitir alerta interno em caso de previsão de temperaturas acima de 35 C.",
          "Reforçar o isolamento térmico das câmaras frias e conferir o funcionamento dos equipamentos de refrigeração.",
          "Acionar o gerador imediatamente em caso de falha elétrica para garantir a continuidade da refrigeração.",
          "Evitar abertura constante das câmaras frias, organizando as atividades em intervalos definidos.",
          "Revisar a rotina de carregamento e descarregamento, priorizando períodos com menor incidência solar.",
          "Proteger a carga contra exposição direta ao sol utilizando lonas, toldos ou abrigos temporários.",
          "Garantir condições de conforto térmico aos colaboradores: disponibilizar pontos de hidratação, ventilação adequada e pausas extras em locais sombreados.",
          "O Gestor de Manutenção deve registrar leituras de temperatura e tensão elétrica."
        ],
        contatos: [
          { nome: "Rodnei", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Eduardo", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "manifestacoes-sociais",
        titulo: "Manifestações Sociais",
        passos: [
          "Monitorar em tempo real (imprensa, redes oficiais, rádio e aplicativos de trânsito) os pontos de bloqueio e rotas impactadas.",
          "Suspender preventivamente as operações nas áreas afetadas, priorizando a segurança dos colaboradores e evitando deslocamentos para zonas de risco.",
          "Acionar o gestor de logística e segurança do trabalho para avaliar a extensão e o impacto da manifestação.",
          "Comunicar a Central de Operações e gestores regionais sobre a ocorrência e rotas comprometidas.",
          "Redirecionar os veículos em rota, orientando motoristas sobre caminhos alternativos ou pontos seguros de parada.",
          "Registrar o evento e manter contato constante com as autoridades locais (PM, PRF, Defesa Civil) para atualização sobre liberação das vias.",
          "Caso a manifestação esteja próxima da unidade operacional, adotar medidas de proteção patrimonial e pessoal: reforçar portões e acessos; suspender temporariamente o atendimento externo; manter somente equipe essencial nas dependências.",
          "Comunicar imediatamente o GOD, Logística e Qualidade sobre quaisquer falhas que possam afetar o produto ou a operação."
        ],
        contatos: [
          { nome: "Rodnei", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Eduardo", telefone: "(067) 99647-2489", foto: "" },
          { nome: "José Alfredo", telefone: "(051) 99957-8262", foto: "" }
        ]
      },
      {
        id: "assalto-a-unidade",
        titulo: "Assalto à Unidade",
        passos: [
          "Manter a calma e não reagir.",
          "Não discutir, nem fixar o olhar diretamente nos agressores.",
          "Evitar movimentos bruscos e seguir as orientações dos assaltantes.",
          "Proteger-se e proteger terceiros, mantendo distância segura.",
          "Após a saída dos assaltantes e somente quando seguro, comunicar: Polícia Militar (190), revendedores e responsável pela Segurança do Trabalho / Patrimonial."
        ],
        contatos: [
          { nome: "Polícia Militar", telefone: "190", foto: "" },
          { nome: "Getro", telefone: "(067) 99803-6463", foto: "" },
          { nome: "Alexandre", telefone: "(067) 99604-9121", foto: "" },
          { nome: "Jairo", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Eduardo", telefone: "(067) 99906-4151", foto: "" }
        ]
      },
      {
        id: "incendio-na-unidade",
        titulo: "Incêndio na Unidade",
        passos: [
          "Acionar imediatamente o alarme de incêndio.",
          "Comunicar o Corpo de Bombeiros e autoridades competentes.",
          "Acionar a Brigada de Incêndio Interna para conter o fogo e realizar evacuação segura.",
          "Priorizar a evacuação segura de todos os colaboradores, seguindo rotas de emergência pré-definidas.",
          "Isolar áreas de risco, desligando energia elétrica, gás e outros sistemas críticos, se seguro.",
          "Não tentar apagar incêndio sem treinamento ou equipamento adequado.",
          "Designar pontos de encontro seguros para contagem de pessoas."
        ],
        contatos: [
          { nome: "Bombeiros", telefone: "193", foto: "" },
          { nome: "Jairo", telefone: "(067) 99906-4151", foto: "" },
          { nome: "Bombeiro", telefone: "(067) 99803-6463", foto: "" },
          { nome: "Getro", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Alexandre", telefone: "(067) 99604-9121", foto: "" },
          { nome: "Eduardo", telefone: "(067) 99906-4151", foto: "" }
        ]
      }
    ],
    corumba: [
      {
        id: "corte-energia-eletrica",
        titulo: "Corte de Energia Elétrica",
        passos: [
          "Verificar se a falha é geral ou restrita à unidade.",
          "Após a queda de energia, o gerador é acionado automaticamente em até 30 segundos.",
          "O Gestor de Manutenção ou colaborador designado deve acompanhar o acionamento e confirmar o restabelecimento da energia em todos os setores essenciais (faturamento, roteirização, câmaras frias, sistemas de TI, etc.).",
          "Registrar o horário de acionamento e desligamento, além de monitorar continuamente o funcionamento do equipamento enquanto estiver em operação.",
          "Monitorar nível de combustível, ruídos, vibrações, temperatura e alarmes do gerador.",
          "Em caso de anomalias, interromper o uso e comunicar imediatamente o Gestor de Manutenção.",
          "Se a operação em modo gerador ultrapassar 2 horas, registrar o consumo de combustível e estimar a autonomia restante."
        ],
        contatos: [
          { nome: "William", telefone: "(067) 99257-2704", foto: "" },
          { nome: "Raquel", telefone: "0800 510 0116", foto: "" },
          { nome: "Energisa", telefone: "(067) 99855-7356", foto: "" }
        ]
      },
      {
        id: "queda-sistema-ti",
        titulo: "Queda de Sistema (TI)",
        passos: [
          "Situação atual: três links de internet (Vivo, Oi, BrDigital) instalados com redundância física.",
          "Monitorar continuamente estabilidade e latência dos três links.",
          "Manter registro atualizado dos contatos de suporte técnico das operadoras.",
          "Testar periodicamente a troca automática/manual entre links e documentar resultados.",
          "Registrar tempos de indisponibilidade por provedor para avaliação de SLA."
        ],
        contatos: [
          { nome: "Flávio", telefone: "(067) 99645-2440", foto: "" },
          { nome: "Afrânio", telefone: "(067) 99202-7514", foto: "" }
        ]
      },
      {
        id: "atolamento-em-rota",
        titulo: "Atolamento em Rota",
        passos: [
          "Acionar o Supervisor de Frota imediatamente para registrar o evento e avaliar a necessidade de resgate.",
          "Acionar o Supervisor de Distribuição, informando o ponto exato, condições da via e tipo de veículo envolvido.",
          "Acionar o Tratorista responsável pelo apoio operacional, por meio do QR Code de contingência disponível no caminhão.",
          "Permanecer no local em segurança, sinalizando adequadamente a via para evitar acidentes.",
          "Não tentar desatolar o veículo sem apoio técnico, evitando danos mecânicos ou riscos aos colaboradores."
        ],
        contatos: [
          { nome: "Raquel", telefone: "(067) 99693-5940", foto: "" },
          { nome: "Lucas", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99257-2704", foto: "" }
        ]
      },
      {
        id: "greves-externas",
        titulo: "Greves Externas",
        passos: [
          "Confirmar oficialmente a paralisação por meio de fontes confiáveis (sindicatos, órgãos municipais, imprensa).",
          "Acionar o Gestor da Unidade e formalizar o início do Plano de Retomada.",
          "Comunicar colaboradores via grupos internos e aplicativos corporativos.",
          "Levantar os colaboradores que dependem exclusivamente de transporte público.",
          "Identificar equipes essenciais para manter operação mínima (ex.: apoio logístico, distribuição, controle de estoque).",
          "Reorganizar escalas temporárias, priorizando quem possui condução própria, mora próximo ou tem possibilidade de carona."
        ],
        contatos: [
          { nome: "Lucas", telefone: "(067) 99693-5940", foto: "" },
          { nome: "Raquel", telefone: "(067) 99257-2704", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Rodnei", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "temporal-ventos-fortes",
        titulo: "Temporal / Ventos Fortes",
        passos: [
          "Suspender imediatamente atividades externas e de carregamento em áreas descobertas.",
          "Recolher a frota e estacionar veículos em áreas cobertas ou protegidas, sempre que possível.",
          "Desligar equipamentos elétricos e eletrônicos não essenciais para evitar danos por surtos elétricos.",
          "O Gestor de Manutenção deve inspecionar visualmente telhados, calhas e estruturas vulneráveis, garantindo que não haja risco de colapso.",
          "Caso haja risco iminente ou danos visíveis, acionar a equipe de manutenção predial e, se necessário, o Corpo de Bombeiros.",
          "Comunicar o GOD e demais áreas envolvidas (Segurança, Frota e Operações) sobre o status da unidade e as medidas adotadas."
        ],
        contatos: [
          { nome: "Eduardo", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99604-7985", foto: "" }
        ]
      },
      {
        id: "interdicao-das-vias",
        titulo: "Interdição das Vias",
        passos: [
          "Acionar o gestor de logística e transporte para avaliação da extensão e impacto da interdição.",
          "Consultar fontes oficiais (órgãos de trânsito, prefeituras, DER, PRF) para confirmação e previsão de liberação da via.",
          "Acionar plano alternativo de rotas conforme mapeamento prévio (rotas secundárias e desvios autorizados).",
          "Registrar o evento e comunicar o cliente e áreas internas sobre possíveis atrasos ou ajustes de horário.",
          "Avaliar custos adicionais de deslocamento, como pedágios, consumo e horas extras.",
          "Comunicar imediatamente o GOD, Logística e Qualidade sobre quaisquer falhas que possam afetar o produto ou a operação."
        ],
        contatos: [
          { nome: "Rodnei", telefone: "(067) 99693-5940", foto: "" },
          { nome: "Lucas", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "fechamento-de-rotas",
        titulo: "Fechamento de Rotas",
        passos: [
          "Acionar imediatamente o Gestor de Logística e o Supervisor de Frota para avaliação do bloqueio.",
          "Consultar fontes oficiais e canais de monitoramento rodoviário (PRF, DER, mídias locais) para confirmação e previsão de liberação.",
          "Interromper temporariamente as saídas de veículos em direção à rota bloqueada até análise de segurança.",
          "Ativar plano de rotas alternativas previamente mapeadas, priorizando vias seguras e viáveis.",
          "Comunicar clientes e unidades afetadas sobre o impacto no tempo de entrega e possíveis reprogramações.",
          "Avaliar a necessidade de acionar o plano de estoque de segurança, conforme demanda e criticidade dos produtos.",
          "Registrar o evento no sistema interno de contingência, descrevendo impactos e medidas adotadas."
        ],
        contatos: [
          { nome: "Rodnei", telefone: "(067) 99647-2489", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99693-5940", foto: "" },
          { nome: "Lucas", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99844-8848", foto: "" }
        ]
      },
      {
        id: "emergencia-medica",
        titulo: "Emergência Médica",
        passos: [
          "Identificar rapidamente a gravidade da situação e garantir a segurança do local (evitar aglomerações e riscos adicionais).",
          "Acionar o colaborador treinado em primeiros socorros ou brigadista mais próximo.",
          "Prestar os primeiros socorros, sem realizar procedimentos invasivos ou que coloquem o socorrista em risco.",
          "Acionar imediatamente o serviço de emergência (SAMU - 192) ou ambulância conveniada da unidade.",
          "Comunicar o gestor imediato e o SESMT sobre a ocorrência, relatando o local, tipo de emergência e estado da vítima.",
          "Manter contato com a equipe médica até a chegada do socorro especializado, fornecendo informações sobre sinais vitais e evolução da situação."
        ],
        contatos: [
          { nome: "Jecieli", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Paulo Affonso", telefone: "(067) 99647-2489", foto: "" },
          { nome: "Rodnei", telefone: "(051) 99957-8262", foto: "" },
          { nome: "José Alfredo", telefone: "(067) 99836-2326", foto: "" }
        ]
      },
      {
        id: "roubo-distribuicao",
        titulo: "Roubo (Distribuição)",
        passos: [
          "Manter a calma e preservar a integridade física dos colaboradores.",
          "Não reagir em hipótese alguma.",
          "Após o término do evento, acionar imediatamente as autoridades policiais (190 / PRF) e registrar o boletim de ocorrência.",
          "Comunicar a Central de Monitoramento e o Gestor de Segurança do Trabalho / Frota.",
          "Acionar o rastreador do veículo via sistema de telemetria, se possível.",
          "Informar a seguradora e o gestor de risco contratado, conforme protocolo de apólice.",
          "Acionar apoio logístico e transporte de retorno seguro para o motorista e equipe e mobilizar outra equipe para o término da rota.",
          "Preservar as evidências e registros eletrônicos (GPS, câmeras, telemetria, comunicações) para investigação."
        ],
        contatos: [
          { nome: "José Alfredo", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Rodnei", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Eduardo", telefone: "(051) 99957-8262", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "incendio-em-rota",
        titulo: "Incêndio em Rota",
        passos: [
          "Interromper a rota com segurança, afastando-se da área de risco e priorizando a preservação da vida.",
          "Acionar o Corpo de Bombeiros (193) e comunicar imediatamente o Gestor de Logística e o time de Segurança do Trabalho.",
          "Ativar o rastreamento veicular e informar a localização exata do veículo ao time de monitoramento.",
          "Caso o incêndio seja em via pública próxima, buscar rotas alternativas previamente mapeadas.",
          "Preservar a carga, se possível e seguro, e manter a área isolada até autorização das autoridades.",
          "Caso o veículo seja atingido, acionar o seguro e a assistência da transportadora imediatamente."
        ],
        contatos: [
          { nome: "José Alfredo", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Rodnei", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Eduardo", telefone: "(051) 99957-8262", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "ondas-calor-temperaturas-extremas",
        titulo: "Ondas de Calor / Temperaturas Extremas",
        passos: [
          "Monitorar previsões meteorológicas e emitir alerta interno em caso de previsão de temperaturas acima de 35 C.",
          "Reforçar o isolamento térmico das câmaras frias e conferir o funcionamento dos equipamentos de refrigeração.",
          "Acionar o gerador imediatamente em caso de falha elétrica para garantir a continuidade da refrigeração.",
          "Evitar abertura constante das câmaras frias, organizando as atividades em intervalos definidos.",
          "Revisar a rotina de carregamento e descarregamento, priorizando períodos com menor incidência solar.",
          "Proteger a carga contra exposição direta ao sol utilizando lonas, toldos ou abrigos temporários.",
          "Garantir condições de conforto térmico aos colaboradores: disponibilizar pontos de hidratação, ventilação adequada e pausas extras em locais sombreados.",
          "O Gestor de Manutenção deve registrar leituras de temperatura e tensão elétrica."
        ],
        contatos: [
          { nome: "Rodnei", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Eduardo", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "manifestacoes-sociais",
        titulo: "Manifestações Sociais",
        passos: [
          "Monitorar em tempo real (imprensa, redes oficiais, rádio e aplicativos de trânsito) os pontos de bloqueio e rotas impactadas.",
          "Suspender preventivamente as operações nas áreas afetadas, priorizando a segurança dos colaboradores e evitando deslocamentos para zonas de risco.",
          "Acionar o gestor de logística e segurança do trabalho para avaliar a extensão e o impacto da manifestação.",
          "Comunicar a Central de Operações e gestores regionais sobre a ocorrência e rotas comprometidas.",
          "Redirecionar os veículos em rota, orientando motoristas sobre caminhos alternativos ou pontos seguros de parada.",
          "Registrar o evento e manter contato constante com as autoridades locais (PM, PRF, Defesa Civil) para atualização sobre liberação das vias.",
          "Caso a manifestação esteja próxima da unidade operacional, adotar medidas de proteção patrimonial e pessoal: reforçar portões e acessos; suspender temporariamente o atendimento externo; manter somente equipe essencial nas dependências.",
          "Comunicar imediatamente o GOD, Logística e Qualidade sobre quaisquer falhas que possam afetar o produto ou a operação."
        ],
        contatos: [
          { nome: "Rodnei", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Eduardo", telefone: "(067) 99647-2489", foto: "" },
          { nome: "José Alfredo", telefone: "(051) 99957-8262", foto: "" }
        ]
      },
      {
        id: "assalto-a-unidade",
        titulo: "Assalto à Unidade",
        passos: [
          "Manter a calma e não reagir.",
          "Não discutir, nem fixar o olhar diretamente nos agressores.",
          "Evitar movimentos bruscos e seguir as orientações dos assaltantes.",
          "Proteger-se e proteger terceiros, mantendo distância segura.",
          "Após a saída dos assaltantes e somente quando seguro, comunicar: Polícia Militar (190), revendedores e responsável pela Segurança do Trabalho / Patrimonial."
        ],
        contatos: [
          { nome: "Polícia Militar", telefone: "190", foto: "" },
          { nome: "Raquel", telefone: "(067) 99604-9121", foto: "" },
          { nome: "Getro", telefone: "(067) 99257-2704", foto: "" },
          { nome: "Jairo", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Eduardo", telefone: "(067) 99906-4151", foto: "" }
        ]
      },
      {
        id: "incendio-na-unidade",
        titulo: "Incêndio na Unidade",
        passos: [
          "Acionar imediatamente o alarme de incêndio.",
          "Comunicar o Corpo de Bombeiros e autoridades competentes.",
          "Acionar a Brigada de Incêndio Interna para conter o fogo e realizar evacuação segura.",
          "Priorizar a evacuação segura de todos os colaboradores, seguindo rotas de emergência pré-definidas.",
          "Isolar áreas de risco, desligando energia elétrica, gás e outros sistemas críticos, se seguro.",
          "Não tentar apagar incêndio sem treinamento ou equipamento adequado.",
          "Designar pontos de encontro seguros para contagem de pessoas."
        ],
        contatos: [
          { nome: "Jairo", telefone: "(067) 99257-2704", foto: "" },
          { nome: "Bombeiro", telefone: "(067) 99906-4151", foto: "" },
          { nome: "Getro", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Eduardo", telefone: "(067) 99604-9121", foto: "" },
          { nome: "Raquel", telefone: "193", foto: "" }
        ]
      }
    ],
    coxim: [
      {
        id: "corte-energia-eletrica",
        titulo: "Corte de Energia Elétrica",
        passos: [
          "Verificar se a falha é geral ou restrita à unidade.",
          "Após a queda de energia, o gerador é acionado automaticamente em até 30 segundos.",
          "O Gestor de Manutenção ou colaborador designado deve acompanhar o acionamento e confirmar o restabelecimento da energia em todos os setores essenciais (faturamento, roteirização, câmaras frias, sistemas de TI, etc.).",
          "Registrar o horário de acionamento e desligamento, além de monitorar continuamente o funcionamento do equipamento enquanto estiver em operação.",
          "Monitorar nível de combustível, ruídos, vibrações, temperatura e alarmes do gerador.",
          "Em caso de anomalias, interromper o uso e comunicar imediatamente o Gestor de Manutenção.",
          "Se a operação em modo gerador ultrapassar 2 horas, registrar o consumo de combustível e estimar a autonomia restante."
        ],
        contatos: [
          { nome: "Weslley", telefone: "0800 510 0116", foto: "" },
          { nome: "Energisa", telefone: "(067) 99283-8431", foto: "" }
        ]
      },
      {
        id: "queda-sistema-ti",
        titulo: "Queda de Sistema (TI)",
        passos: [
          "Situação atual: três links de internet (Vivo, Oi, BrDigital) instalados com redundância física.",
          "Monitorar continuamente estabilidade e latência dos três links.",
          "Manter registro atualizado dos contatos de suporte técnico das operadoras.",
          "Testar periodicamente a troca automática/manual entre links e documentar resultados.",
          "Registrar tempos de indisponibilidade por provedor para avaliação de SLA."
        ],
        contatos: [
          { nome: "Flávio", telefone: "(067) 99645-2440", foto: "" },
          { nome: "Afrânio", telefone: "(067) 99202-7514", foto: "" }
        ]
      },
      {
        id: "atolamento-em-rota",
        titulo: "Atolamento em Rota",
        passos: [
          "Acionar o Supervisor de Frota imediatamente para registrar o evento e avaliar a necessidade de resgate.",
          "Acionar o Supervisor de Distribuição, informando o ponto exato, condições da via e tipo de veículo envolvido.",
          "Acionar o Tratorista responsável pelo apoio operacional, por meio do QR Code de contingência disponível no caminhão.",
          "Permanecer no local em segurança, sinalizando adequadamente a via para evitar acidentes.",
          "Não tentar desatolar o veículo sem apoio técnico, evitando danos mecânicos ou riscos aos colaboradores."
        ],
        contatos: [
          { nome: "Lucas", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99283-8431", foto: "" },
          { nome: "Weslley", telefone: "(067) 99693-5940", foto: "" }
        ]
      },
      {
        id: "greves-externas",
        titulo: "Greves Externas",
        passos: [
          "Confirmar oficialmente a paralisação por meio de fontes confiáveis (sindicatos, órgãos municipais, imprensa).",
          "Acionar o Gestor da Unidade e formalizar o início do Plano de Retomada.",
          "Comunicar colaboradores via grupos internos e aplicativos corporativos.",
          "Levantar os colaboradores que dependem exclusivamente de transporte público.",
          "Identificar equipes essenciais para manter operação mínima (ex.: apoio logístico, distribuição, controle de estoque).",
          "Reorganizar escalas temporárias, priorizando quem possui condução própria, mora próximo ou tem possibilidade de carona."
        ],
        contatos: [
          { nome: "Lucas", telefone: "(067) 99693-5940", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99283-8431", foto: "" },
          { nome: "Weslley", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Rodnei", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "temporal-ventos-fortes",
        titulo: "Temporal / Ventos Fortes",
        passos: [
          "Suspender imediatamente atividades externas e de carregamento em áreas descobertas.",
          "Recolher a frota e estacionar veículos em áreas cobertas ou protegidas, sempre que possível.",
          "Desligar equipamentos elétricos e eletrônicos não essenciais para evitar danos por surtos elétricos.",
          "O Gestor de Manutenção deve inspecionar visualmente telhados, calhas e estruturas vulneráveis, garantindo que não haja risco de colapso.",
          "Caso haja risco iminente ou danos visíveis, acionar a equipe de manutenção predial e, se necessário, o Corpo de Bombeiros.",
          "Comunicar o GOD e demais áreas envolvidas (Segurança, Frota e Operações) sobre o status da unidade e as medidas adotadas."
        ],
        contatos: [
          { nome: "Eduardo", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99604-7985", foto: "" }
        ]
      },
      {
        id: "interdicao-das-vias",
        titulo: "Interdição das Vias",
        passos: [
          "Acionar o gestor de logística e transporte para avaliação da extensão e impacto da interdição.",
          "Consultar fontes oficiais (órgãos de trânsito, prefeituras, DER, PRF) para confirmação e previsão de liberação da via.",
          "Acionar plano alternativo de rotas conforme mapeamento prévio (rotas secundárias e desvios autorizados).",
          "Registrar o evento e comunicar o cliente e áreas internas sobre possíveis atrasos ou ajustes de horário.",
          "Avaliar custos adicionais de deslocamento, como pedágios, consumo e horas extras.",
          "Comunicar imediatamente o GOD, Logística e Qualidade sobre quaisquer falhas que possam afetar o produto ou a operação."
        ],
        contatos: [
          { nome: "Rodnei", telefone: "(067) 99693-5940", foto: "" },
          { nome: "Lucas", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "fechamento-de-rotas",
        titulo: "Fechamento de Rotas",
        passos: [
          "Acionar imediatamente o Gestor de Logística e o Supervisor de Frota para avaliação do bloqueio.",
          "Consultar fontes oficiais e canais de monitoramento rodoviário (PRF, DER, mídias locais) para confirmação e previsão de liberação.",
          "Interromper temporariamente as saídas de veículos em direção à rota bloqueada até análise de segurança.",
          "Ativar plano de rotas alternativas previamente mapeadas, priorizando vias seguras e viáveis.",
          "Comunicar clientes e unidades afetadas sobre o impacto no tempo de entrega e possíveis reprogramações.",
          "Avaliar a necessidade de acionar o plano de estoque de segurança, conforme demanda e criticidade dos produtos.",
          "Registrar o evento no sistema interno de contingência, descrevendo impactos e medidas adotadas."
        ],
        contatos: [
          { nome: "Rodnei", telefone: "(067) 99693-5940", foto: "" },
          { nome: "Lucas", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99283-8431", foto: "" },
          { nome: "Weslley", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "emergencia-medica",
        titulo: "Emergência Médica",
        passos: [
          "Identificar rapidamente a gravidade da situação e garantir a segurança do local (evitar aglomerações e riscos adicionais).",
          "Acionar o colaborador treinado em primeiros socorros ou brigadista mais próximo.",
          "Prestar os primeiros socorros, sem realizar procedimentos invasivos ou que coloquem o socorrista em risco.",
          "Acionar imediatamente o serviço de emergência (SAMU - 192) ou ambulância conveniada da unidade.",
          "Comunicar o gestor imediato e o SESMT sobre a ocorrência, relatando o local, tipo de emergência e estado da vítima.",
          "Manter contato com a equipe médica até a chegada do socorro especializado, fornecendo informações sobre sinais vitais e evolução da situação."
        ],
        contatos: [
          { nome: "Jecieli", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Paulo Affonso", telefone: "(067) 99647-2489", foto: "" },
          { nome: "Rodnei", telefone: "(051) 99957-8262", foto: "" },
          { nome: "José Alfredo", telefone: "(067) 99836-2326", foto: "" }
        ]
      },
      {
        id: "roubo-distribuicao",
        titulo: "Roubo (Distribuição)",
        passos: [
          "Manter a calma e preservar a integridade física dos colaboradores.",
          "Não reagir em hipótese alguma.",
          "Após o término do evento, acionar imediatamente as autoridades policiais (190 / PRF) e registrar o boletim de ocorrência.",
          "Comunicar a Central de Monitoramento e o Gestor de Segurança do Trabalho / Frota.",
          "Acionar o rastreador do veículo via sistema de telemetria, se possível.",
          "Informar a seguradora e o gestor de risco contratado, conforme protocolo de apólice.",
          "Acionar apoio logístico e transporte de retorno seguro para o motorista e equipe e mobilizar outra equipe para o término da rota.",
          "Preservar as evidências e registros eletrônicos (GPS, câmeras, telemetria, comunicações) para investigação."
        ],
        contatos: [
          { nome: "José Alfredo", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Rodnei", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Eduardo", telefone: "(051) 99957-8262", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "incendio-em-rota",
        titulo: "Incêndio em Rota",
        passos: [
          "Interromper a rota com segurança, afastando-se da área de risco e priorizando a preservação da vida.",
          "Acionar o Corpo de Bombeiros (193) e comunicar imediatamente o Gestor de Logística e o time de Segurança do Trabalho.",
          "Ativar o rastreamento veicular e informar a localização exata do veículo ao time de monitoramento.",
          "Caso o incêndio seja em via pública próxima, buscar rotas alternativas previamente mapeadas.",
          "Preservar a carga, se possível e seguro, e manter a área isolada até autorização das autoridades.",
          "Caso o veículo seja atingido, acionar o seguro e a assistência da transportadora imediatamente."
        ],
        contatos: [
          { nome: "Bombeiros", telefone: "193", foto: "" },
          { nome: "José Alfredo", telefone: "(067) 99851-6719", foto: "" },
          { nome: "Júlio", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Rodnei", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Eduardo", telefone: "(051) 99957-8262", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "ondas-calor-temperaturas-extremas",
        titulo: "Ondas de Calor / Temperaturas Extremas",
        passos: [
          "Monitorar previsões meteorológicas e emitir alerta interno em caso de previsão de temperaturas acima de 35 C.",
          "Reforçar o isolamento térmico das câmaras frias e conferir o funcionamento dos equipamentos de refrigeração.",
          "Acionar o gerador imediatamente em caso de falha elétrica para garantir a continuidade da refrigeração.",
          "Evitar abertura constante das câmaras frias, organizando as atividades em intervalos definidos.",
          "Revisar a rotina de carregamento e descarregamento, priorizando períodos com menor incidência solar.",
          "Proteger a carga contra exposição direta ao sol utilizando lonas, toldos ou abrigos temporários.",
          "Garantir condições de conforto térmico aos colaboradores: disponibilizar pontos de hidratação, ventilação adequada e pausas extras em locais sombreados.",
          "O Gestor de Manutenção deve registrar leituras de temperatura e tensão elétrica."
        ],
        contatos: [
          { nome: "Rodnei", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Eduardo", telefone: "(067) 99844-8848", foto: "" },
          { nome: "Jecieli", telefone: "(067) 99647-2489", foto: "" }
        ]
      },
      {
        id: "manifestacoes-sociais",
        titulo: "Manifestações Sociais",
        passos: [
          "Monitorar em tempo real (imprensa, redes oficiais, rádio e aplicativos de trânsito) os pontos de bloqueio e rotas impactadas.",
          "Suspender preventivamente as operações nas áreas afetadas, priorizando a segurança dos colaboradores e evitando deslocamentos para zonas de risco.",
          "Acionar o gestor de logística e segurança do trabalho para avaliar a extensão e o impacto da manifestação.",
          "Comunicar a Central de Operações e gestores regionais sobre a ocorrência e rotas comprometidas.",
          "Redirecionar os veículos em rota, orientando motoristas sobre caminhos alternativos ou pontos seguros de parada.",
          "Registrar o evento e manter contato constante com as autoridades locais (PM, PRF, Defesa Civil) para atualização sobre liberação das vias.",
          "Caso a manifestação esteja próxima da unidade operacional, adotar medidas de proteção patrimonial e pessoal: reforçar portões e acessos; suspender temporariamente o atendimento externo; manter somente equipe essencial nas dependências.",
          "Comunicar imediatamente o GOD, Logística e Qualidade sobre quaisquer falhas que possam afetar o produto ou a operação."
        ],
        contatos: [
          { nome: "Rodnei", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Eduardo", telefone: "(067) 99647-2489", foto: "" },
          { nome: "José Alfredo", telefone: "(051) 99957-8262", foto: "" }
        ]
      },
      {
        id: "assalto-a-unidade",
        titulo: "Assalto à Unidade",
        passos: [
          "Manter a calma e não reagir.",
          "Não discutir, nem fixar o olhar diretamente nos agressores.",
          "Evitar movimentos bruscos e seguir as orientações dos assaltantes.",
          "Proteger-se e proteger terceiros, mantendo distância segura.",
          "Após a saída dos assaltantes e somente quando seguro, comunicar: Polícia Militar (190), revendedores e responsável pela Segurança do Trabalho / Patrimonial."
        ],
        contatos: [
          { nome: "Polícia Militar", telefone: "190", foto: "" },
          { nome: "Getro", telefone: "(067) 99283-8431", foto: "" },
          { nome: "Jairo", telefone: "(067) 99604-9121", foto: "" },
          { nome: "Eduardo", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Weslley", telefone: "(067) 99906-4151", foto: "" }
        ]
      },
      {
        id: "incendio-na-unidade",
        titulo: "Incêndio na Unidade",
        passos: [
          "Acionar imediatamente o alarme de incêndio.",
          "Comunicar o Corpo de Bombeiros e autoridades competentes.",
          "Acionar a Brigada de Incêndio Interna para conter o fogo e realizar evacuação segura.",
          "Priorizar a evacuação segura de todos os colaboradores, seguindo rotas de emergência pré-definidas.",
          "Isolar áreas de risco, desligando energia elétrica, gás e outros sistemas críticos, se seguro.",
          "Não tentar apagar incêndio sem treinamento ou equipamento adequado.",
          "Designar pontos de encontro seguros para contagem de pessoas."
        ],
        contatos: [
          { nome: "Jairo", telefone: "(067) 99906-4151", foto: "" },
          { nome: "Bombeiro", telefone: "(067) 99604-7985", foto: "" },
          { nome: "Getro", telefone: "(067) 99604-9121", foto: "" },
          { nome: "Weslley", telefone: "(067) 99283-8431", foto: "" },
          { nome: "Eduardo", telefone: "193", foto: "" }
        ]
      }
    ]
  },
  contatosPorFilial: {
    "campo-grande": [
      { nome: "Supervisor de Frota", telefone: "(67) 99999-0001", foto: "" },
      { nome: "Plantão Operacional", telefone: "(67) 99999-0002", foto: "" },
      { nome: "Gestor da Filial", telefone: "(67) 99999-0003", foto: "" }
    ],
    aquidauana: [
      { nome: "Supervisor de Frota", telefone: "(67) 98888-0001", foto: "" },
      { nome: "Plantão Operacional", telefone: "(67) 98888-0002", foto: "" },
      { nome: "Gestor da Filial", telefone: "(67) 98888-0003", foto: "" }
    ],
    corumba: [
      { nome: "Supervisor de Frota", telefone: "(67) 97777-0001", foto: "" },
      { nome: "Plantão Operacional", telefone: "(67) 97777-0002", foto: "" },
      { nome: "Gestor da Filial", telefone: "(67) 97777-0003", foto: "" }
    ],
    coxim: [
      { nome: "Supervisor de Frota", telefone: "(67) 96666-0001", foto: "" },
      { nome: "Plantão Operacional", telefone: "(67) 96666-0002", foto: "" },
      { nome: "Gestor da Filial", telefone: "(67) 96666-0003", foto: "" }
    ]
  }
};

const SOS_CANONICAL_PHONES = {
  energisa: "08005100116",
  eduardo: "(067) 99604-7985",
  flavio: "(067) 99645-2440",
  afranio: "(067) 99202-7514",
  lucas: "(067) 99693-5940",
  julio: "(067) 99851-6719",
  rodnei: "(067) 99647-2489",
  jecieli: "(067) 99844-8848",
  "jose-alfredo": "(051) 99957-8262",
  "paulo-affonso": "(067) 99836-2326",
  jairo: "(067) 99604-9121",
  getro: "(067) 99906-4151",
  ana: "(067) 99986-1486",
  alan: "(067) 99238-3962",
  alexandre: "(067) 99803-6463",
  weslley: "(067) 99283-8431",
  william: "(067) 99855-7356",
  raquel: "(067) 99257-2704"
};

function normalizeContactName(name) {
  return String(name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
}

function normalizeContactsPhoneBook(contactList) {
  if (!Array.isArray(contactList)) return;
  contactList.forEach((contact) => {
    const key = normalizeContactName(contact.nome);
    if (SOS_CANONICAL_PHONES[key]) {
      contact.telefone = SOS_CANONICAL_PHONES[key];
    }
  });
}

Object.values(SOS_DATA.ocorrenciasPorFilial || {}).forEach((occList) => {
  if (!Array.isArray(occList)) return;
  occList.forEach((occ) => normalizeContactsPhoneBook(occ.contatos));
});

Object.values(SOS_DATA.contatosPorFilial || {}).forEach(normalizeContactsPhoneBook);
SOS_DATA.canonicalPhones = SOS_CANONICAL_PHONES;
