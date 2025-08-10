const questions = [
    // CIÊNCIA (100 questões)
    {
        question: "A Terra é plana.",
        answer: false,
        explanation: "A Terra é esférica, como comprovado por diversos estudos científicos e observações espaciais."
    },
    {
        question: "Água fervente pode congelar mais rápido que água em temperatura ambiente.",
        answer: true,
        explanation: "Este fenômeno é conhecido como Efeito Mpemba, onde em certas condições, a água quente pode congelar mais rápido que a fria."
    },
    {
        question: "O DNA humano é 50% idêntico ao de uma banana.",
        answer: true,
        explanation: "Os humanos compartilham cerca de 50% de seu DNA com bananas, demonstrando nossa conexão evolutiva com outras formas de vida."
    },
    {
        question: "Diamantes são formados a partir do carvão.",
        answer: false,
        explanation: "Embora ambos sejam feitos de carbono, diamantes são formados em condições específicas no manto terrestre, enquanto o carvão é um material fóssil."
    },
    {
        question: "O Sol é uma estrela anã amarela.",
        answer: true,
        explanation: "O Sol é classificado como uma estrela anã amarela do tipo espectral G2V."
    },
    {
        question: "A Terra gira ao redor do Sol.",
        answer: true,
        explanation: "A Terra orbita o Sol a uma velocidade média de cerca de 107.000 km/h."
    },
    {
        question: "A camada de ozônio protege a Terra dos raios ultravioletas.",
        answer: true,
        explanation: "A camada de ozônio absorve a maior parte da radiação ultravioleta prejudicial do Sol, protegendo a vida na Terra."
    },
    {
        question: "A Lua tem atmosfera como a Terra.",
        answer: false,
        explanation: "A Lua possui uma exosfera extremamente fina, mas não uma atmosfera densa como a Terra."
    },
    {
        question: "Os seres humanos utilizam apenas 10% do cérebro.",
        answer: false,
        explanation: "Estudos mostram que praticamente todas as áreas do cérebro têm alguma função ativa em diferentes momentos."
    },
    {
        question: "O sistema solar tem oito planetas.",
        answer: true,
        explanation: "O sistema solar possui oito planetas reconhecidos oficialmente: Mercúrio, Vênus, Terra, Marte, Júpiter, Saturno, Urano e Netuno."
    },
    {
        question: "Os peixes respiram oxigênio dissolvido na água.",
        answer: true,
        explanation: "Os peixes possuem brânquias que extraem oxigênio dissolvido na água para a respiração."
    },
    {
        question: "O fogo é um estado da matéria.",
        answer: false,
        explanation: "O fogo é uma reação química exotérmica chamada combustão, não um estado da matéria."
    },
    {
        question: "As células do corpo humano possuem núcleo.",
        answer: true,
        explanation: "A maioria das células humanas possuem núcleo, exceto os glóbulos vermelhos, que perdem seu núcleo ao amadurecer."
    },
    {
        question: "Os morcegos são cegos.",
        answer: false,
        explanation: "Os morcegos podem enxergar, mas utilizam principalmente a ecolocalização para se orientar no escuro."
    },
    {
        question: "A velocidade da luz no vácuo é a mesma para todos os observadores.",
        answer: true,
        explanation: "Segundo a Teoria da Relatividade de Einstein, a velocidade da luz no vácuo é constante e independente do referencial."
    },
    {
        question: "Os tubarões são mamíferos.",
        answer: false,
        explanation: "Os tubarões são peixes cartilaginosos e não mamíferos, pois respiram através de brânquias e não amamentam seus filhotes."
    },
    {
        question: "O carbono é o principal elemento químico da vida.",
        answer: true,
        explanation: "O carbono é essencial para a formação de moléculas orgânicas, como proteínas, lipídios, carboidratos e DNA."
    },
    {
        question: "A temperatura do espaço é extremamente quente.",
        answer: false,
        explanation: "O espaço interestelar é extremamente frio, com temperaturas próximas ao zero absoluto (-273,15°C)."
    },
    {
        question: "As formigas conseguem carregar até 50 vezes seu próprio peso corporal.",
        answer: true,
        explanation: "Algumas espécies de formigas podem carregar até 50 vezes o seu peso corporal devido à sua estrutura corporal eficiente."
    },
    {
        question: "A Primeira Guerra Mundial começou em 1914.",
        answer: true,
        explanation: "A Primeira Guerra Mundial começou em 28 de julho de 1914 após o assassinato do arquiduque Francisco Ferdinando."
    },
    {
        question: "Napoleão Bonaparte foi imperador da França.",
        answer: true,
        explanation: "Napoleão Bonaparte foi imperador da França entre 1804 e 1815."
    },
    {
        question: "A Revolução Francesa ocorreu no século XIX.",
        answer: false,
        explanation: "A Revolução Francesa ocorreu entre 1789 e 1799, portanto, no século XVIII."
    },
    {
        question: "Cristóvão Colombo descobriu a América em 1492.",
        answer: true,
        explanation: "Cristóvão Colombo chegou ao continente americano em 12 de outubro de 1492."
    },
    {
        question: "A escravidão no Brasil foi abolida em 1822.",
        answer: false,
        explanation: "A escravidão no Brasil foi abolida em 13 de maio de 1888 com a assinatura da Lei Áurea."
    },
    {
        question: "A Segunda Guerra Mundial terminou em 1945.",
        answer: true,
        explanation: "A Segunda Guerra Mundial terminou oficialmente em 2 de setembro de 1945."
    },
    {
        question: "O Tratado de Versalhes foi assinado após a Segunda Guerra Mundial.",
        answer: false,
        explanation: "O Tratado de Versalhes foi assinado em 1919, após a Primeira Guerra Mundial."
    },
    {
        question: "O Império Romano caiu em 476 d.C.",
        answer: true,
        explanation: "O Império Romano do Ocidente caiu oficialmente em 476 d.C. com a deposição de Rômulo Augusto."
    },
    {
        question: "O Egito Antigo era governado por presidentes.",
        answer: false,
        explanation: "O Egito Antigo era governado por faraós, considerados deuses na Terra."
    },
    {
        question: "A Guerra Fria foi um conflito militar direto entre EUA e URSS.",
        answer: false,
        explanation: "A Guerra Fria foi uma disputa geopolítica e ideológica entre EUA e URSS sem confronto militar direto."
    },
    {
        question: "A Revolução Industrial começou na Inglaterra.",
        answer: true,
        explanation: "A Revolução Industrial começou na Inglaterra no século XVIII."
    },
    {
        question: "Os Maias, Astecas e Incas foram civilizações da América pré-colombiana.",
        answer: true,
        explanation: "Os Maias, Astecas e Incas desenvolveram grandes civilizações na América antes da chegada dos europeus."
    },
    {
        question: "O Muro de Berlim foi derrubado em 1989.",
        answer: true,
        explanation: "O Muro de Berlim caiu em 9 de novembro de 1989, marcando o fim da Guerra Fria."
    },
    {
        question: "O feudalismo era um sistema econômico da Grécia Antiga.",
        answer: false,
        explanation: "O feudalismo foi um sistema econômico, político e social predominante na Europa medieval."
    },
    {
        question: "A Revolução Russa aconteceu em 1917.",
        answer: true,
        explanation: "A Revolução Russa de 1917 levou à criação da União Soviética."
    },
    {
        question: "O Renascimento foi um movimento artístico e cultural da Idade Média.",
        answer: false,
        explanation: "O Renascimento ocorreu entre os séculos XIV e XVI, marcando o início da Idade Moderna."
    },
    {
        question: "A Peste Negra matou cerca de um terço da população europeia no século XIV.",
        answer: true,
        explanation: "A Peste Negra devastou a Europa entre 1347 e 1351, causando milhões de mortes."
    },
    {
        question: "O Brasil foi colonizado por Portugal.",
        answer: true,
        explanation: "O Brasil foi colonizado por Portugal a partir de 1500."
    },
    {
        question: "A Revolta dos Malês foi uma rebelião de escravizados no Brasil.",
        answer: true,
        explanation: "A Revolta dos Malês ocorreu na Bahia em 1835 e foi liderada por escravizados muçulmanos."
    },
    {
        question: "O Brasil é o maior país da América do Sul em extensão territorial.",
        answer: true,
        explanation: "O Brasil ocupa aproximadamente 8,5 milhões de km², sendo o maior país da América do Sul."
    },
    {
        question: "O deserto do Saara é o maior deserto do mundo.",
        answer: false,
        explanation: "O maior deserto do mundo é a Antártica, seguido do Saara, que é o maior deserto quente do mundo."
    },
    {
        question: "A Linha do Equador passa pelo Brasil.",
        answer: true,
        explanation: "A Linha do Equador atravessa o Brasil, passando pelos estados do Amapá, Amazonas, Pará, Roraima e Rondônia."
    },
    {
        question: "A Rússia é o maior país do mundo em extensão territorial.",
        answer: true,
        explanation: "A Rússia ocupa cerca de 17 milhões de km², sendo o maior país em extensão territorial do mundo."
    },
    {
        question: "O Monte Everest é a montanha mais alta do mundo.",
        answer: true,
        explanation: "O Monte Everest possui 8.848 metros de altitude e está localizado na cordilheira do Himalaia."
    },
    {
        question: "Os oceanos cobrem aproximadamente 70% da superfície terrestre.",
        answer: true,
        explanation: "Cerca de 71% da superfície da Terra é coberta por água, sendo a maioria composta por oceanos."
    },
    {
        question: "A Amazônia é a maior floresta tropical do mundo.",
        answer: true,
        explanation: "A floresta Amazônica ocupa cerca de 5,5 milhões de km², sendo a maior floresta tropical do mundo."
    },
    {
        question: "O rio Amazonas é o mais extenso do mundo.",
        answer: false,
        explanation: "O rio Amazonas disputa o título de rio mais extenso do mundo com o Nilo, mas é o de maior volume de água."
    },
    {
        question: "A capital da Austrália é Sydney.",
        answer: false,
        explanation: "A capital da Austrália é Camberra, e não Sydney."
    },
    {
        question: "O Brasil possui cinco regiões geográficas oficiais.",
        answer: true,
        explanation: "As regiões do Brasil são Norte, Nordeste, Centro-Oeste, Sudeste e Sul."
    },
    {
        question: "A Cordilheira dos Andes é a maior cadeia de montanhas do mundo.",
        answer: false,
        explanation: "A maior cadeia de montanhas do mundo é o Himalaia. Os Andes são a maior cordilheira da América do Sul."
    },
    {
        question: "O Japão está localizado no continente asiático.",
        answer: true,
        explanation: "O Japão é um arquipélago situado na Ásia Oriental, no oceano Pacífico."
    },
    {
        question: "A África é o maior continente do mundo.",
        answer: false,
        explanation: "O maior continente do mundo é a Ásia, seguido pela África."
    },
    {
        question: "A Islândia é um país localizado na América do Norte.",
        answer: false,
        explanation: "A Islândia é um país europeu situado no oceano Atlântico Norte."
    },
    {
        question: "O futebol foi criado na Inglaterra.",
        answer: true,
        explanation: "O futebol moderno surgiu na Inglaterra no século XIX, com a criação das primeiras regras oficiais."
    },
    {
        question: "O Brasil já ganhou cinco Copas do Mundo de futebol.",
        answer: true,
        explanation: "O Brasil venceu a Copa do Mundo da FIFA cinco vezes: 1958, 1962, 1970, 1994 e 2002."
    },
    {
        question: "As Olimpíadas ocorrem a cada três anos.",
        answer: false,
        explanation: "Os Jogos Olímpicos ocorrem a cada quatro anos, alternando entre os Jogos de Verão e os de Inverno."
    },
    {
        question: "O basquete foi inventado nos Estados Unidos.",
        answer: true,
        explanation: "O basquete foi criado pelo professor James Naismith nos Estados Unidos, em 1891."
    },
    {
        question: "A Maratona é uma corrida de exatamente 42,195 km.",
        answer: true,
        explanation: "A distância oficial de uma maratona é 42,195 km, estabelecida nos Jogos Olímpicos de 1908."
    },
    {
        question: "Pelé marcou mais de 1000 gols na carreira.",
        answer: true,
        explanation: "Pelé marcou oficialmente mais de 1000 gols ao longo de sua carreira profissional."
    },
    {
        question: "O judô é um esporte de origem chinesa.",
        answer: false,
        explanation: "O judô foi criado no Japão pelo mestre Jigoro Kano no final do século XIX."
    },
    {
        question: "O Tour de France é uma competição de ciclismo.",
        answer: true,
        explanation: "O Tour de France é a competição de ciclismo mais prestigiada do mundo, realizada anualmente desde 1903."
    },
    {
        question: "O vôlei de praia foi incluído nos Jogos Olímpicos pela primeira vez em 1996.",
        answer: true,
        explanation: "O vôlei de praia passou a fazer parte do programa olímpico nos Jogos de Atlanta, em 1996."
    },
    {
        question: "O tênis de mesa é originário do Japão.",
        answer: false,
        explanation: "O tênis de mesa teve origem na Inglaterra, no final do século XIX."
    },
    {
        question: "No vôlei de praia são quatro jogadores de cada equipe",
        answer: false,
        explanation: "São dois jogadores de cada time"
    },
    {
        question: "Alguns tatus e preguiças passam até 40% de suas vidas dormindo ou cochilando.",
        answer: false,
        explanation: "Eles passam é 80% do tempo dormindo ou cochilando"
    },
    {
        question: "Em cada jogada no boliche são 15 pinos que o jogador deve derrubar.",
        answer: false,
        explanation: "Em cada jogo são 10 pinos que o jogador deve derrubar"
    },
    {
        question: "As estrelas nascem a partir de nebulosas constituídas por gases, poeira e partículas sólidas.",
        answer: true,
        explanation: "As estrelas são formamdas por nebulosas constituídas por gases e partículas sólidas."
    },
    {
        question: "O Brasil possui 30 Estados e o Distrito Federal.",
        answer: false,
        explanation: "São 26 Estados e o Distrito Federal"
    },
    {
        question: "A luz é uma forma de energia que viaja com a incrível velocidade de cerca de 2 milhões de quilômetros por segundo",
        answer: false,
        explanation: "São 300 mil km por segundo"
    },
    {
        question: "As eleições para presidente no Brasil são realizdas a cada 6 anos",
        answer: false,
        explanation: "São de 4 em 4 anos"
    },
    {
        question: "O jogo onde os jogadores,com a ponta de um taco, tenta acertar um dos seis buracos da mesa com bolas coloridas numa sequência é o mini golfe",
        answer: false,
        explanation: "É a sinuca"
    },
    {
        question: "A Terra e todo o sistema solar estão localizados dentro da galáxia chamada de Andrômeda",
        answer: false,
        explanation: "A galáxia onde está localizado o sistema solar é a Via Láctea"
    },
    {
        question: "A capital da Bahia é Maceió",
        answer: false,
        explanation: "A capital da Bahia é Salvador"
    },
    {
        question: "O estádio Santiago Bernabeu é o estádio do Cruzeiro",
        answer: false,
        explanation: "O estádio Santiago Bernabeu é o estádio do Real Madrid"
    },
    {
        question: "Triângulo retângulo é aquele que possui três ângulos de 90 graus",
        answer: false,
        explanation: "Ele possui um ângulo de 90 graus"
    },
    {
        question: "O El Niño é um fenômeno climático de escala global. Caracteriza-se pelo aquecimento anormal das águas superficiais do oceano Pacífico",
        answer: true,
        explanation: "O fenômeno climático de escala global. Caracteriza-se pelo aquecimento anormal das águas superficiais do oceano Pacífico"
    },
    {
        question: "O jogo que se joga com bolinha de vidro coloridas é o chamado bolinha de gude",
        answer: true,
        explanation: "O jogo que se joga com bolinha de vidro coloridas é o chamado bolinha de gude"
    },
    {
        question: "A saliva é importante enre outras coisas para matar os micróbios da boca",
        answer: true,
        explanation: "A saliva é importante para matar os micróbios da boca"
    },
    {
        question: "A cidade de Harbin na China sedia o Festival internacional de esculturas no gelo, por ser muito frio por lá",
        answer: true,
        explanation: "A cidade de Harbin na China sedia o evento por ser muito frio."
    },
    {
        question: "Algoritmos são siglas usadas em computação para amnter informações em segredos.",
        answer: false,
        explanation: "O algoritmo é uma sequência de passos lógicos para resolver um problema ou realizar uma tarefa."
    },
    {
        question: "A banda que mais vendeu disco no mundo foi Led Zeppelin",
        answer: false,
        explanation: "a banda foi The Beatles"
    },
    {
        question: "O furacão Joaquina, em 2005, devastou os Estados Unidos, com aproximadamente 2 mil mortos",
        answer: false,
        explanation: "Foi o furacão Katrina"
    },
    {
        question: "Todos os quadrados são retângulos",
        answer: true,
        explanation: "Todos os quadrados são retângulos, mas nem todos os retângulos são quadrados."
    },
    {
        question: "No Titanic seis compartimentos se encheram de água, se tevessem sido cincos, o navio não afundaria",
        answer: false,
        explanation: "Se tivessem sido quatro, o navio não afundaria"
    },
    {
        question: "O maior mamífero terrestre brasileiro é a vaca",
        answer: false,
        explanation: "O maior mamífero é a anta que mede 2,01m de comprimento e pesa cerca de 250 kg"
    },
    {
        question: "Um raio matou pelo menos 51 anmais entre vacas e bezerros no Paraná, em 2018",
        answer: true,
        explanation: "Um raio matou 51 animais entre vacas e bezerros no Paraná, em 2018"
    },
    {
        question: "O handebol é jogado por duas equipes e envolve passes de bola com os pés",
        answer: false,
        explanation: "São passes de bola com as mãos"
    },
    {
        question: "Um número é primo é divisível por dois e por ele mesmo",
        answer: false,
        explanation: "Ele precisa ser divisível por 1 e por ele mesmo"
    },
    {
        question: "A batata é uma proteína",
        answer: false,
        explanation: "É um carboidrato"
    },
    {
        question: "O polo aquatico é jogado em piscinas, com sete jogadores de cada time, e seu objetivo é marcar gols",
        answer: true,
        explanation: "O polo aquatico é jogado em piscinas, com sete jogadores de cada time, e seu objetivo é marcar gols"
    },
    {
        question: "Menor mamífero da terra é o beija-flor",
        answer: false,
        explanation: "É um morcego que de asa a asa mede cerca de 16 cm e pesa de 1,7 a 2,0 g. O beija-flor não é mamífero"
    },
    {
        question: "A Gioconda de Leonardo da Vinci foi roubada do Museu do Louvre no século XX",
        answer: true,
        explanation: "Foi roubada em agosto de 1911"
    },
    {
        question: "O esporte predileto da maioria dos brasileiros é o golfe",
        answer: false,
        explanation: "O esporte predileto da maioria dos brasileiros é o futebol"
    },
    {
        question: "O primeiro robô que joga futebol foi feito no Japão",
        answer: true,
        explanation: "Foi feito em 1997 pela empresa japonesa Honda"
    },
    {
        question: "Facebook foi inventado em 2006",
        answer: false,
        explanation: "Foi inventado em 2004"
    },
    {
        question: "Quando Cabral chegou na terras brasileiras ele encontrou garimpeiros e feirantes",
        answer: false,
        explanation: "Ele encontrou índios"
    },
    {
        question: "Os jogos Olímpicos acontecem a cada 4 anos",
        answer: true,
        explanation: "Os Jogos Olímpicos ocorrem a cada quatro anos, alternando entre os Jogos de Verão e os de Inverno."
    },
    {
        question: "Barak Obama, ex-presidente dos Estados Unidos, jogou beisebol com robô no Japão",
        answer: false,
        explanation: "Ele jogou futebol com robôs no Japão"
    },
    {
        question: "A Independência do Brasil foi proclamada por D. Pedro I em 1822",
        answer: true,
        explanation: "Foi proclamada por D. Pedro I em 1822"
    },
    {
        question: "A Olimpíadas tiveram origem na França",
        answer: false,
        explanation: "Foi na Grécia Antiga"
    },
    {
        question: "Londres é a capital da Inglaterra",
        answer: true,
        explanation: "Londres é a capital da Inglaterra"
    },
    {
        question: "As galáxias são formadas por nuvens de gás e poeira",
        answer: true,
        explanation: "As galáxias são formadas por nuvens de gás e poeira"
    },
    {
        question: "A Região Sul do Brasil tem os estados do Rio de Janeiro, Paraná, Rio Grande do Sul e Santa Catarina",
        answer: false,
        explanation: "O Rio de Janeiro pertence a Região Sudeste"
    },
    {
        question: "O Universo contém 100 bilhões de galáxias de tamanho e formas variadas",
        answer: false,
        explanation: "São mais de 200 bilhões de galáxias"
    },
    {
        question: "Os Estados Unidos entraram para a Segunda Guerra Mundial em 1941, logo após os japoneses atacarem Pearl Harbor que fica no Havaí",
        answer: true,
        explanation: "Entrou na guerra em 1941"
    },
    {
        question: "O tênis de mesa é mais conhecido como pingue-pongue",
        answer: true,
        explanation: "O pingue-pongue é um jogo de mesa"
    },
    {
        question: "O chocolate amargo tem 30% de cacau",
        answer: false,
        explanation: "Tem 80% de cacau"
    },
    {
        question: "Hackers tentam invadir contas do Facebook 100 mil vezes todos os dias",
        answer: false,
        explanation: "Tentam invadir 500 mil vezes todos os dias"
    },
    {
        question: "Carne, frango, ovos, peixe, leitão são alimentos ricos em proteínas",
        answer: true,
        explanation: "São alimentos ricos em proteínas"
    },
    {
        question: "Um homem no interior de Minas Gerais criou uma usina geradora de energia nos anos 70",
        answer: true,
        explanation: "Foi um homem quem criou uma usina geradora de energia nos anos 70"
    },
    {
        question: "Os fusos horários são distribuídos a partir do Meridiano de Greenwich: para o norte a hora diminui e para o sul a hora aumenta",
        answer: false,
        explanation: "Para o oeste a hora diminui e para leste aumenta."
    },
    {
        question: "Hugo-Hoyama é recordista brasileiro em Pan-americanos de futebol",
        answer: false,
        explanation: "Ele é campeão de tênis de mesa"
    },
    {
        question: "O profissional formado em Ciências da Computação faz programas de informática, cria aplicativos e desenvolve softwares.",
        answer: true,
        explanation: "O profissional em Ciências da Computação faz programas de informática, cria aplicativos e desenvolve softwares."
    },
    {
        question: "Exemplos de carboidrato: arroz, batata, aveia, mandioca, batata-doce.",
        answer: true,
        explanation: "São carboidratos:arroz, batata, aveia, mandioca, batata-doce. "
    },
    {
        question: "Uma piscina olímpica mede 55 metros de comprimento.",
        answer: false,
        explanation: "Uma piscina olímpica mede 50 metros."
    },
    {
        question: "Um britânico criou um tapete que gera energia com o peso das pegadas.",
        answer: true,
        explanation: "Um britânico criou um tapete que gera energia com o peso das pegadas."
    },
    {
        question: "A gripe espanhola foi uma pandemia que matou mais de 50 milhões de pessoas em 1918 e 1919.",
        answer: true,
        explanation: "A gripe espanhola matou mais de 50 milhões de pessoas em 1918 e 1919"
    },
    {
        question: "Ayrton Senna disputou 161 grandes prêmios de Fórmula 1 e venceu 41 vezes.",
        answer: true,
        explanation: "Ayrton Senna disputou 161 grandes prêmios de Fórmula 1 e venceu 41 vezes."
    },
    {
        question: "Um beija-flor pesa menos que uma moeda.",
        answer: true,
        explanation: "Um beija-flor pesa menos que uma moeda."
    },
    {
        question: "Pateta, Pato Donald, Minnie são personagens de Walt Disney.",
        answer: true,
        explanation: "São personagens de Walt Disney."
    },
    {
        question: "No futebol de salão temos 2 tempos de jogo com duração de 35 minutos cada tempo.",
        answer: false,
        explanation: "A duração é de 20 minutos cada tempo."
    },
    {
        question: "Os porcos podem ter queimaduras solares nas suas peles",
        answer: true,
        explanation: "Os porcos podem ter queimaduras solares nas suas peles."
    },
    {
        question: "A barragem que rompeu em Mariana, Minas Gerais em 2015 foi a de Barra Bonita.",
        answer: false,
        explanation: "Foi a barragem do Fundão"
    },
    {
        question: "José ALdo e Anderson Silva são campeões de boxe.",
        answer: false,
        explanation: "São campeões de MMA."
    },
    {
        question: "As girafas limpam a orelha com a própria língua.",
        answer: true,
        explanation: "As girafas limpam a orelha com a própria língua."
    },
    {
        question: "O apelido Lady Di foi dado para a cantora Lady Gaga.",
        answer: false,
        explanation: "Lady Di é o apelido de Diana, a Princesa de Gales."
    },
    {
        question: "O país que ganhou a Copa do Mundo de 1970 foi Portugal",
        answer: false,
        explanation: "O país que ganhou a Copa do Mundo de 1970 foi Brasil."
    },
    {
        question: "Japão em 2016, premiou a Rede Municipal de Ensino do Recife em robótica.",
        answer: true,
        explanation: "Foi em 2016"
    },
    {
        question: "A cenoura é rica em betacaroteno e fibras.",
        answer: true,
        explanation: "A cenoura é rica em betacaroteno e fibras."
    },
    {
        question: "Michael Schumacher foi um piloto de Fórmula 1 vencedor de 7 títulos mundiais.",
        answer: true,
        explanation: "Michael Schumacher foi um piloto de Fórmula 1 vencedor de 7 títulos mundiais."
    },
    {
        question: "Cachorros entendem mais  de 1500 palavras.",
        answer: true,
        explanation: "Cachorros entendem mais de 1500 palavras."
    },
    {
        question: "Tomate é fruta",
        answer: true,
        explanation: "Tomate é fruta"
    },
    {
        question: "Manuel Francisco dos Santos mais conhecido cmo Mané Garrincha foi um jogador famoso de vôlei do Brasil",
        answer: false,
        explanation: "Ele foi jogador de futebol"
    },
    {
        question: "O primeiro Robô foi feito em 1954",
        answer: true,
        explanation: "Foi feito em 1954"
    },
    {
        question: "A Disneylândia foi o primeiro parque de Walt Disney e fica localizado em Los Angeles",
        answer: true,
        explanation: "Foi o primeiro parte e foi criado em 1955"
    },
    {
        question: "Um cachorroé capaz de sentir o cheiro de um humano a mais de 15 km.",
        answer: false,
        explanation: "Sentem o cheiro a 1 km."
    },
    {
        question: "O rio São Francisco é conhecido como 'Velho Chico'.",
        answer: true,
        explanation: "É conhecido como 'Velho Chico'."
    },
    {
        question: "Fechar os aplicativos no celular consome menos bateria.",
        answer: true,
        explanation: "Fechar os aplicativos consome menos bateria."
    },
    {
        question: "O ponto mais alto do planeta é o Monte Fuji.",
        answer: false,
        explanation: "É o Monte Everest."
    },
    {
        question: "Geladeira ou carros conectados na internet podem ser invadidos.",
        answer: true,
        explanation: "Podem ser invadidos."
    },
    {
        question: "No trecho: 'Os alunos estudaram bastante para a prova' a palavra 'bastante' é  um advérbio.",
        answer: true,
        explanation: "bastante é um advérbio."
    },
    {
        question: "'Há' e 'a' podem ser usados como sinônimos quadno indicam tempo passado.",
        answer: false,
        explanation: "'Há' indica tempo decorrido; 'a' indica tempo futuro ou distância."

    },
    {
        question: "Os verbos 'trazer' e 'trancar' pertencem à mesma conjugação verbal.",
        answer: false,
        explanation: "'Trazer' é da 2ª conjugação, enquanto 'trancar' é da 1ª conjugação."

    },
    {
        question: "O número 25 é um número primo",
        answer: false,
        explanation: "25 é dividido por 1,5 e 25, então não é primo."
    },
    {
        question: "Se dobrarmos um número par, o resultados sempre será um número ímpar",
        answer: false,
        explanation: "O dobro de um número par continua sendo par."
    },
    {
        question: "O número zero é considerado um número natural",
        answer: true,
        explanation: "Depende da convenção,  mas geralmente, o conjunto dos números naturais inclui o zero."

    },
    {
        question: "Um quilômetro equivale a 1000 gramas",
        answer: true,
        explanation: "Um quilograma equivale a 1000 gramas"
    },
    {
        question: "O número 2 é o único número primo que é par",
        answer: true,
        explanation: "O número 2 é o único número primo que é par."
    },    


];

// Array para armazenar índices de questões não utilizadas
let unusedQuestions = [];

function initializeQuestionsUsage() {
    // Resetar o array de questões não utilizadas
    unusedQuestions = [...Array(questions.length).keys()];
    // Embaralhar o array para garantir aleatoriedade
    shuffleArray(unusedQuestions);
}

// Função para embaralhar array (algoritmo Fisher-Yates)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function getRandomQuestion() {
    // Se todas as questões já foram usadas, reinicializar
    if (unusedQuestions.length === 0) {
        initializeQuestionsUsage();
    }
    
    // Pegar a próxima questão não utilizada
    const questionIndex = unusedQuestions.pop();
    
    // Salvar o estado atual
    localStorage.setItem('unusedQuestions', JSON.stringify(unusedQuestions));
    
    return questions[questionIndex];
}

// Modificar a inicialização para carregar estado salvo
window.onload = function() {
    const savedUnused = localStorage.getItem('unusedQuestions');
    if (savedUnused) {
        unusedQuestions = JSON.parse(savedUnused);
    } else {
        initializeQuestionsUsage();
    }
}

// Função para resetar o uso das questões
function resetQuestionsUsage() {
    initializeQuestionsUsage();
    localStorage.removeItem('unusedQuestions');
} 