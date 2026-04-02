const EXERCISES = [
    // === PESO CORPORAL - CALISTENIA ===
    {
        name: "Burpee",
        category: "bodyweight",
        label: "Peso Corporal",
        reps: "10 repetições",
        muscles: "Corpo inteiro",
        instructions: [
            "Em pé, agache e coloque as mãos no chão na frente dos pés",
            "Salte os pés para trás, ficando em posição de prancha",
            "Faça uma flexão completa, tocando o peito no chão",
            "Salte os pés de volta para perto das mãos",
            "Salte explosivamente para cima, estendendo os braços acima da cabeça",
            "Aterrisse suavemente e repita imediatamente"
        ]
    },
    {
        name: "Flexão de Braço",
        category: "bodyweight",
        label: "Peso Corporal",
        reps: "15 repetições",
        muscles: "Peito, tríceps, ombros",
        instructions: [
            "Posicione as mãos no chão, um pouco mais abertas que a largura dos ombros",
            "Mantenha o corpo reto como uma prancha, do topo da cabeça aos calcanhares",
            "Desça o peito em direção ao chão, controlando o movimento",
            "Mantenha os cotovelos a 45 graus do corpo",
            "Empurre o chão para subir até estender completamente os braços",
            "Não deixe o quadril cair nem subir demais"
        ]
    },
    {
        name: "Agachamento",
        category: "bodyweight",
        label: "Peso Corporal",
        reps: "20 repetições",
        muscles: "Quadríceps, glúteos, posterior",
        instructions: [
            "Pés na largura dos ombros, pontas dos pés levemente para fora",
            "Braços estendidos à frente para equilíbrio",
            "Agache empurrando o quadril para trás como se fosse sentar",
            "Desça até as coxas ficarem paralelas ao chão ou mais",
            "Mantenha os joelhos alinhados com os pés, não deixe cair para dentro",
            "Empurre o chão com os calcanhares para subir"
        ]
    },
    {
        name: "Agachamento com Salto",
        category: "bodyweight",
        label: "Peso Corporal",
        reps: "12 repetições",
        muscles: "Quadríceps, glúteos, panturrilha",
        instructions: [
            "Inicie na posição de agachamento padrão",
            "Desça até as coxas ficarem paralelas ao chão",
            "Exploda para cima, saltando o mais alto que conseguir",
            "Use os braços para dar impulso ao salto",
            "Aterrisse suavemente na ponta dos pés, absorvendo o impacto nos joelhos",
            "Desça imediatamente para o próximo agachamento"
        ]
    },
    {
        name: "Prancha",
        category: "bodyweight",
        label: "Peso Corporal",
        reps: "40 segundos",
        muscles: "Core, ombros, lombar",
        instructions: [
            "Apoie os antebraços no chão, cotovelos abaixo dos ombros",
            "Estenda as pernas atrás, apoiando nos dedos dos pés",
            "Mantenha o corpo em linha reta, contraia o abdômen",
            "Não deixe o quadril cair ou subir demais",
            "Respire normalmente e mantenha a posição pelo tempo indicado",
            "Aperte os glúteos para estabilizar o quadril"
        ]
    },
    {
        name: "Mountain Climber",
        category: "bodyweight",
        label: "Peso Corporal",
        reps: "20 repetições (cada lado)",
        muscles: "Core, ombros, quadríceps",
        instructions: [
            "Comece na posição de prancha alta, mãos no chão",
            "Traga um joelho em direção ao peito rapidamente",
            "Enquanto retorna, traga o outro joelho ao peito",
            "Mantenha os quadris baixos e o core contraído",
            "Faça o movimento como se estivesse correndo no lugar",
            "Mantenha um ritmo rápido e constante"
        ]
    },
    {
        name: "Polichinelo",
        category: "bodyweight",
        label: "Peso Corporal",
        reps: "30 repetições",
        muscles: "Corpo inteiro, cardio",
        instructions: [
            "Em pé, pés juntos, braços ao lado do corpo",
            "Salte abrindo as pernas além da largura dos ombros",
            "Ao mesmo tempo, eleve os braços acima da cabeça",
            "Salte novamente, fechando pernas e abaixando braços",
            "Mantenha um ritmo constante e controlado",
            "Aterrisse suavemente, absorvendo o impacto"
        ]
    },
    {
        name: "Flexão Diamante",
        category: "bodyweight",
        label: "Peso Corporal",
        reps: "10 repetições",
        muscles: "Tríceps, peito interno",
        instructions: [
            "Posição de flexão, mas com as mãos juntas formando um losango/diamante",
            "Polegares e indicadores se tocam no chão",
            "Desça o peito em direção às mãos, controlando o movimento",
            "Mantenha os cotovelos próximos ao corpo",
            "Empurre para cima até estender completamente os braços",
            "Mantenha o core contraído durante todo o movimento"
        ]
    },
    {
        name: "Avanço (Lunge)",
        category: "bodyweight",
        label: "Peso Corporal",
        reps: "12 repetições (cada perna)",
        muscles: "Quadríceps, glúteos, equilíbrio",
        instructions: [
            "Em pé, dê um passo largo à frente com uma perna",
            "Desça o corpo até o joelho de trás quase tocar o chão",
            "O joelho da frente não deve ultrapassar a ponta do pé",
            "Mantenha o tronco ereto e o core contraído",
            "Empurre com o calcanhar da frente para voltar à posição inicial",
            "Alterne as pernas a cada repetição"
        ]
    },
    {
        name: "Abdominal Bicicleta",
        category: "bodyweight",
        label: "Peso Corporal",
        reps: "20 repetições (cada lado)",
        muscles: "Abdômen, oblíquos",
        instructions: [
            "Deite de costas, mãos atrás da cabeça",
            "Eleve os ombros do chão, contraia o abdômen",
            "Traga o joelho direito ao peito e gire o tronco, cotovelo esquerdo ao joelho",
            "Estenda a perna direita enquanto troca: joelho esquerdo ao peito",
            "Faça o movimento de pedalar, alternando os lados",
            "Não puxe o pescoço, o movimento vem do abdômen"
        ]
    },
    {
        name: "Flexão Hindu",
        category: "bodyweight",
        label: "Peso Corporal",
        reps: "8 repetições",
        muscles: "Ombros, peito, lombar, flexibilidade",
        instructions: [
            "Comece em posição de V invertido (cachorro olhando para baixo)",
            "Pés e mãos no chão, quadril elevado",
            "Dobre os cotovelos e mergulhe o corpo para frente, rasando o chão",
            "Continue o movimento levantando o peito, estendendo os braços",
            "Termine olhando para cima (cobra), braços estendidos",
            "Empurre o quadril para cima, voltando ao V invertido"
        ]
    },
    {
        name: "Prancha Lateral",
        category: "bodyweight",
        label: "Peso Corporal",
        reps: "30 segundos (cada lado)",
        muscles: "Oblíquos, core lateral",
        instructions: [
            "Deite de lado, apoie o antebraço no chão, cotovelo abaixo do ombro",
            "Empilhe os pés ou coloque um à frente do outro",
            "Eleve o quadril, formando uma linha reta do ombro ao tornozelo",
            "Braço livre pode ficar no quadril ou apontando para cima",
            "Mantenha o abdômen contraído e respire normalmente",
            "Troque de lado após o tempo indicado"
        ]
    },
    {
        name: "Agachamento Pistol (assistido)",
        category: "bodyweight",
        label: "Peso Corporal",
        reps: "6 repetições (cada perna)",
        muscles: "Quadríceps, glúteos, equilíbrio",
        instructions: [
            "Fique em pé sobre uma perna, a outra estendida à frente",
            "Braços estendidos à frente para equilíbrio",
            "Desça lentamente sobre uma perna, mantendo a outra no ar",
            "Vá o mais baixo que conseguir com controle",
            "Use uma parede ou cadeira como apoio se necessário",
            "Empurre o calcanhar para subir de volta"
        ]
    },

    // === KETTLEBELL 20KG ===
    {
        name: "Swing com Kettlebell",
        category: "kettlebell",
        label: "Kettlebell 20kg",
        reps: "15 repetições",
        muscles: "Posterior, glúteos, core",
        instructions: [
            "Pés um pouco além da largura dos ombros, kettlebell no chão à frente",
            "Agache, segure o kettlebell com as duas mãos",
            "Puxe o kettlebell entre as pernas como um passe de futebol americano",
            "Estenda explosivamente o quadril, projetando o kettlebell à frente",
            "O kettlebell deve subir até a altura dos ombros com a força do quadril",
            "Deixe ele voltar entre as pernas e repita sem pausar"
        ]
    },
    {
        name: "Goblet Squat",
        category: "kettlebell",
        label: "Kettlebell 20kg",
        reps: "12 repetições",
        muscles: "Quadríceps, glúteos, core",
        instructions: [
            "Segure o kettlebell pelas alças, contra o peito",
            "Pés na largura dos ombros, pontas dos pés levemente para fora",
            "Agache profundamente, mantendo o kettlebell junto ao corpo",
            "Cotovelos entre os joelhos na posição mais baixa",
            "Mantenha o peito erguido e as costas retas",
            "Empurre o chão para voltar à posição em pé"
        ]
    },
    {
        name: "Clean & Press com Kettlebell",
        category: "kettlebell",
        label: "Kettlebell 20kg",
        reps: "8 repetições (cada braço)",
        muscles: "Ombros, tríceps, core",
        instructions: [
            "Kettlebell no chão entre os pés, agache e segure com uma mão",
            "Puxe o kettlebell para cima em um movimento limpo até o ombro",
            "O kettlebell deve apoiar no antebraço, cotovelo contra o corpo",
            "Pressione para cima até estender completamente o braço",
            "Controle a descida de volta ao ombro e depois ao chão",
            "Complete todas as reps de um lado antes de trocar"
        ]
    },
    {
        name: "Turkish Get Up",
        category: "kettlebell",
        label: "Kettlebell 20kg",
        reps: "4 repetições (cada lado)",
        muscles: "Corpo inteiro, estabilidade",
        instructions: [
            "Deite de costas, segure o kettlebell com um braço estendido para cima",
            "Dobre o joelho do mesmo lado, pé apoiado no chão",
            "Empurre o cotovelo oposto no chão e suba para a mão",
            "Eleve o quadril e passe a perna para trás, ficando de joelhos",
            "Levante-se até ficar em pé, mantendo o kettlebell para cima o tempo todo",
            "Retorne ao chão invertendo cada passo, com controle"
        ]
    },
    {
        name: "Remada com Kettlebell",
        category: "kettlebell",
        label: "Kettlebell 20kg",
        reps: "12 repetições (cada braço)",
        muscles: "Costas, bíceps",
        instructions: [
            "Incline o tronco para frente a 45 graus, joelhos levemente flexionados",
            "Segure o kettlebell com uma mão, braço estendido para baixo",
            "Puxe o kettlebell em direção ao quadril, cotovelo apontando para trás",
            "Aperte as costas no topo do movimento",
            "Desça controladamente até estender o braço",
            "Mantenha o core contraído para proteger a lombar"
        ]
    },
    {
        name: "Kettlebell Sumo Deadlift",
        category: "kettlebell",
        label: "Kettlebell 20kg",
        reps: "15 repetições",
        muscles: "Posterior, glúteos, adutores",
        instructions: [
            "Pés bem abertos, pontas dos pés para fora a 45 graus",
            "Kettlebell no chão entre os pés",
            "Agache e segure o kettlebell com as duas mãos",
            "Mantenha o peito erguido e as costas retas",
            "Levante-se estendendo quadril e joelhos simultaneamente",
            "Aperte os glúteos no topo e desça controladamente"
        ]
    },
    {
        name: "Kettlebell High Pull",
        category: "kettlebell",
        label: "Kettlebell 20kg",
        reps: "12 repetições",
        muscles: "Ombros, trapézio, posterior",
        instructions: [
            "Posição inicial como no swing, kettlebell entre as pernas",
            "Estenda o quadril explosivamente como no swing",
            "Quando o kettlebell subir, puxe os cotovelos para cima e para trás",
            "O kettlebell deve chegar à altura do queixo",
            "Cotovelos acima das mãos no ponto mais alto",
            "Controle a descida e repita o movimento fluido"
        ]
    },

    // === ELÁSTICO 25KG ===
    {
        name: "Remada com Elástico",
        category: "elastic",
        label: "Elástico 25kg",
        reps: "15 repetições",
        muscles: "Costas, bíceps",
        instructions: [
            "Sente no chão com as pernas estendidas à frente",
            "Passe o elástico pela sola dos pés, segure as pontas",
            "Mantenha o peito erguido e as costas retas",
            "Puxe o elástico em direção ao abdômen, apertando as escápulas",
            "Controle o retorno, sentindo a tensão nas costas",
            "Não balance o tronco, o movimento é dos braços e costas"
        ]
    },
    {
        name: "Rosca Bíceps com Elástico",
        category: "elastic",
        label: "Elástico 25kg",
        reps: "15 repetições",
        muscles: "Bíceps",
        instructions: [
            "Pise no elástico com os dois pés, segure as pontas",
            "Braços ao lado do corpo, palmas viradas para frente",
            "Flexione os cotovelos, trazendo as mãos em direção aos ombros",
            "Mantenha os cotovelos fixos ao lado do corpo",
            "Aperte o bíceps no topo e desça controladamente",
            "Não balance o corpo para gerar impulso"
        ]
    },
    {
        name: "Desenvolvimento com Elástico",
        category: "elastic",
        label: "Elástico 25kg",
        reps: "12 repetições",
        muscles: "Ombros, tríceps",
        instructions: [
            "Pise no centro do elástico, segure as pontas na altura dos ombros",
            "Palmas viradas para frente, cotovelos flexionados",
            "Pressione para cima até estender completamente os braços",
            "Controle a descida de volta à posição inicial",
            "Mantenha o core contraído para não arquear as costas",
            "O elástico deve estar tenso durante todo o movimento"
        ]
    },
    {
        name: "Agachamento com Elástico",
        category: "elastic",
        label: "Elástico 25kg",
        reps: "15 repetições",
        muscles: "Quadríceps, glúteos",
        instructions: [
            "Pise no elástico com os dois pés na largura dos ombros",
            "Segure as pontas na altura dos ombros",
            "Agache como um agachamento normal, mantendo a tensão no elástico",
            "O elástico adiciona resistência na subida",
            "Empurre o chão com os calcanhares para subir",
            "Mantenha o peito erguido durante todo o movimento"
        ]
    },
    {
        name: "Extensão Tríceps com Elástico",
        category: "elastic",
        label: "Elástico 25kg",
        reps: "15 repetições",
        muscles: "Tríceps",
        instructions: [
            "Segure uma ponta do elástico atrás da cabeça com uma mão",
            "A outra mão segura a outra ponta atrás da lombar",
            "A mão de cima estende o braço para cima, contra a resistência",
            "Mantenha o cotovelo apontando para cima, próximo à cabeça",
            "Estenda completamente e desça controladamente",
            "Troque o braço após completar as repetições"
        ]
    },
    {
        name: "Puxada Facial com Elástico",
        category: "elastic",
        label: "Elástico 25kg",
        reps: "15 repetições",
        muscles: "Deltóide posterior, trapézio",
        instructions: [
            "Prenda o elástico em um ponto fixo à altura do rosto (porta, pilar)",
            "Segure as pontas com as duas mãos, braços estendidos à frente",
            "Puxe o elástico em direção ao rosto, abrindo os cotovelos",
            "Aperte as escápulas e o deltóide posterior no final",
            "Retorne controladamente à posição inicial",
            "Mantenha os cotovelos na altura dos ombros"
        ]
    },

    // === COM CADEIRA/APOIO ===
    {
        name: "Tríceps no Banco (Dips)",
        category: "chair",
        label: "Cadeira/Apoio",
        reps: "12 repetições",
        muscles: "Tríceps, peito, ombros",
        instructions: [
            "Sente na borda da cadeira, mãos ao lado do quadril",
            "Deslize o quadril para fora da cadeira, apoiando-se nas mãos",
            "Pernas estendidas à frente (mais difícil) ou flexionadas (mais fácil)",
            "Desça o corpo flexionando os cotovelos a 90 graus",
            "Cotovelos apontando para trás, não para os lados",
            "Empurre para cima até estender os braços completamente"
        ]
    },
    {
        name: "Step Up na Cadeira",
        category: "chair",
        label: "Cadeira/Apoio",
        reps: "10 repetições (cada perna)",
        muscles: "Quadríceps, glúteos",
        instructions: [
            "Fique de frente para uma cadeira firme ou banco baixo",
            "Coloque um pé inteiro sobre a cadeira",
            "Empurre com o calcanhar e suba até ficar em pé sobre a cadeira",
            "Desça controladamente com a mesma perna",
            "Mantenha o tronco ereto durante todo o movimento",
            "Complete todas as reps de um lado antes de trocar"
        ]
    },
    {
        name: "Flexão Inclinada (pés na cadeira)",
        category: "chair",
        label: "Cadeira/Apoio",
        reps: "12 repetições",
        muscles: "Peito superior, ombros",
        instructions: [
            "Coloque os pés na cadeira, mãos no chão na largura dos ombros",
            "Corpo reto como uma prancha inclinada",
            "Desça o peito em direção ao chão, flexionando os cotovelos",
            "Toque o peito no chão se possível",
            "Empurre para cima até estender os braços",
            "A inclinação aumenta a ativação do peito superior e ombros"
        ]
    },
    {
        name: "Búlgaro Split Squat",
        category: "chair",
        label: "Cadeira/Apoio",
        reps: "10 repetições (cada perna)",
        muscles: "Quadríceps, glúteos, equilíbrio",
        instructions: [
            "De costas para a cadeira, coloque o peito do pé de trás na cadeira",
            "Perna da frente a um passo largo de distância",
            "Desça o corpo flexionando a perna da frente",
            "O joelho de trás deve descer em direção ao chão",
            "O joelho da frente não deve ultrapassar a ponta do pé",
            "Empurre com o calcanhar da frente para subir"
        ]
    },
    {
        name: "L-Sit na Cadeira",
        category: "chair",
        label: "Cadeira/Apoio",
        reps: "20 segundos (3 séries)",
        muscles: "Core, quadríceps, tríceps",
        instructions: [
            "Sente na borda da cadeira, mãos firmes na borda ao lado do quadril",
            "Estenda as pernas para frente, mantendo-as retas",
            "Empurre as mãos para baixo, elevando o corpo da cadeira",
            "Tente manter as pernas paralelas ao chão",
            "Mantenha os abdominais contraídos ao máximo",
            "Se muito difícil, mantenha os joelhos flexionados"
        ]
    },
    {
        name: "Elevação de Panturrilha na Cadeira",
        category: "chair",
        label: "Cadeira/Apoio",
        reps: "20 repetições",
        muscles: "Panturrilha",
        instructions: [
            "Fique em pé atrás da cadeira, usando-a como apoio para equilíbrio",
            "Pés na largura do quadril",
            "Eleve-se na ponta dos pés o mais alto que conseguir",
            "Segure no topo por 1 segundo, contraindo a panturrilha",
            "Desça lentamente até os calcanhares tocarem o chão",
            "Para mais dificuldade, faça com uma perna só"
        ]
    }
];

const WORKOUT_NAMES = [
    "Inferno Total",
    "Destruidor",
    "Sem Misericórdia",
    "Fogo nas Veias",
    "Modo Besta",
    "Ataque Relâmpago",
    "Massacre Corporal",
    "Tempestade",
    "Protocolo JAB",
    "Impacto Máximo",
    "Zona de Guerra",
    "Nocaute"
];
