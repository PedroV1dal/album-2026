// Generates 20 stickers for a team: badge(1) + 11 players(2-12) + photo(13) + 7 players(14-20)
function makeStickers(code, players) {
  const s = [{ code: `${code}1`, name: 'Escudo', type: 'badge', foil: true }]
  for (let i = 0; i < 11; i++) {
    s.push({ code: `${code}${i + 2}`, name: players[i] || `Jogador ${i + 1}`, type: 'player' })
  }
  s.push({ code: `${code}13`, name: 'Foto do Time', type: 'panorama' })
  for (let i = 11; i < 18; i++) {
    s.push({ code: `${code}${i + 3}`, name: players[i] || `Jogador ${i + 1}`, type: 'player' })
  }
  return s
}

export const FWC_SECTION = {
  code: 'FWC', name: 'FIFA World Cup 2026™', flag: '🏆',
  color: '#c8102e', textColor: '#fff', type: 'intro',
  stickers: [
    { code: 'FWC00', name: 'Logo Panini', type: 'special', foil: true },
    { code: 'FWC1',  name: 'Emblema Oficial', type: 'special', foil: true },
    { code: 'FWC2',  name: 'Emblema Oficial', type: 'special', foil: true },
    { code: 'FWC3',  name: 'Emblema Oficial', type: 'special', foil: true },
    { code: 'FWC4',  name: 'Mascote Oficial', type: 'special', foil: true },
    { code: 'FWC5',  name: 'Slogan Oficial', type: 'special', foil: true },
    { code: 'FWC6',  name: 'Bola Oficial', type: 'special', foil: true },
    { code: 'FWC7',  name: 'Canadá – País Sede', type: 'special', foil: true },
    { code: 'FWC8',  name: 'México – País Sede', type: 'special', foil: true },
    { code: 'FWC9',  name: 'EUA – País Sede', type: 'special', foil: true },
    { code: 'FWC10', name: 'Museu FIFA – Itália 1934', type: 'museum', foil: true },
    { code: 'FWC11', name: 'Museu FIFA – Itália 1938', type: 'museum', foil: true },
    { code: 'FWC12', name: 'Museu FIFA – Uruguai 1950', type: 'museum', foil: true },
    { code: 'FWC13', name: 'Museu FIFA – Alemanha 1954', type: 'museum', foil: true },
    { code: 'FWC14', name: 'Museu FIFA – Brasil 1958', type: 'museum', foil: true },
    { code: 'FWC15', name: 'Museu FIFA – Brasil 1962', type: 'museum', foil: true },
    { code: 'FWC16', name: 'Museu FIFA – Inglaterra 1966', type: 'museum', foil: true },
    { code: 'FWC17', name: 'Museu FIFA – Brasil 1970', type: 'museum', foil: true },
    { code: 'FWC18', name: 'Museu FIFA – Argentina 1978', type: 'museum', foil: true },
    { code: 'FWC19', name: 'Museu FIFA – Itália 1982', type: 'museum', foil: true },
  ]
}

export const TEAMS = [
  {
    code: 'ALG', name: 'Argélia', flag: '🇩🇿', color: '#016a33', textColor: '#fff', confederation: 'CAF',
    stickers: makeStickers('ALG', ['Rais M\'Bolhi','Riyad Mahrez','Saïd Benrahma','Ismaël Bennacer','Ramy Bensebaïni','Aïssa Mandi','Yacine Brahimi','Andy Delort','Sofiane Feghouli','Islam Slimani','Baghdad Bounedjah','Bilal Boutobba','Haris Belkebla','Djamel Benlamri','Mehdi Tahrat','Oussama Idrissi','Ilies Akhomach','Houssem Aouar'])
  },
  {
    code: 'ARG', name: 'Argentina', flag: '🇦🇷', color: '#74ACDF', textColor: '#fff', confederation: 'CONMEBOL',
    stickers: makeStickers('ARG', ['Emiliano Martínez','Nahuel Molina','Cristian Romero','Lisandro Martínez','Nicolás Tagliafico','Rodrigo De Paul','Enzo Fernández','Alexis Mac Allister','Lionel Messi','Lautaro Martínez','Julián Álvarez','Nicolás González','Paulo Dybala','Franco Armani','Leandro Paredes','Giovani Lo Celso','Valentín Carboni','Thiago Almada'])
  },
  {
    code: 'AUS', name: 'Austrália', flag: '🇦🇺', color: '#00843D', textColor: '#fff', confederation: 'AFC',
    stickers: makeStickers('AUS', ['Mat Ryan','Mathew Leckie','Harry Souttar','Miloš Degenek','Aziz Behich','Aaron Mooy','Jackson Irvine','Riley McGree','Ajdin Hrustic','Mitch Duke','Martin Boyle','Craig Goodwin','Rhyan Grant','Jamie Maclaren','Kusini Yengi','Cameron Devlin','Joel King','Marco Tilio'])
  },
  {
    code: 'AUT', name: 'Áustria', flag: '🇦🇹', color: '#ED2939', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('AUT', ['Patrick Pentz','Stefan Lainer','David Alaba','Kevin Danso','Philipp Mwene','Florian Grillitsch','Konrad Laimer','Marcel Sabitzer','Christoph Baumgartner','Michael Gregoritsch','Marko Arnautović','Patrick Wimmer','Nicolas Seiwald','Romano Schmid','Maximilian Wöber','Xaver Schlager','Florian Kainz','Andreas Weimann'])
  },
  {
    code: 'BEL', name: 'Bélgica', flag: '🇧🇪', color: '#EF3340', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('BEL', ['Thibaut Courtois','Arthur Theate','Wout Faes','Zeno Debast','Timothy Castagne','Amadou Onana','Kevin De Bruyne','Youri Tielemans','Romelu Lukaku','Dodi Lukebakio','Leandro Trossard','Alexis Saelemaekers','Thomas Meunier','Charles De Ketelaere','Jeremy Doku','Arthur Vermeeren','Lois Openda','Maxim De Cuyper'])
  },
  {
    code: 'BIH', name: 'Bósnia e Herzegovina', flag: '🇧🇦', color: '#002395', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('BIH', ['Kenan Pirić','Sead Kolašinac','Anel Ahmedhodžić','Ermin Bičakčić','Jusuf Gazibegović','Miralem Pjanić','Amer Gojak','Edin Džeko','Ermedin Demirović','Benjamin Šeško','Dario Šarić','Asmir Begović','Luka Menalo','Kenan Kodro','Husein Balić','Adnan Januzaj','Jasmin Mujezinović','Armin Hodžić'])
  },
  {
    code: 'BRA', name: 'Brasil', flag: '🇧🇷', color: '#009C3B', textColor: '#FFDF00', confederation: 'CONMEBOL',
    stickers: makeStickers('BRA', ['Alisson','Ederson','Danilo','Éder Militão','Marquinhos','Gabriel Magalhães','Casemiro','Bruno Guimarães','Lucas Paquetá','Rodrygo','Vinicius Jr.','Endrick','Raphinha','Gabriel Martinelli','Richarlison','Gabriel','Savinho','André'])
  },
  {
    code: 'CAN', name: 'Canadá', flag: '🇨🇦', color: '#D80621', textColor: '#fff', confederation: 'CONCACAF',
    stickers: makeStickers('CAN', ['Maxime Crépeau','Alphonso Davies','Kamal Miller','Scott Kennedy','Derek Cornelius','Stephen Eustáquio','Jonathan David','Tajon Buchanan','Cyle Larin','Lucas Cavallini','Ismaël Koné','Junior Hoilett','Richie Laryea','Liam Millar','Mark-Anthony Kaye','Alistair Johnston','Theo Corbeanu','Jacen Russell-Rowe'])
  },
  {
    code: 'CIV', name: 'Costa do Marfim', flag: '🇨🇮', color: '#F77F00', textColor: '#fff', confederation: 'CAF',
    stickers: makeStickers('CIV', ['Badra Ali Sangaré','Serge Aurier','Willy Boly','Simon Deli','Ghislain Konan','Franck Kessié','Ibrahim Sangaré','Sébastien Haller','Nicolas Pépé','Wilfried Zaha','Amad Diallo','Jean-Philippe Krasso','Oumar Diakité','Ousmane Diomandé','Odilon Kossounou','Simon Adingra','Wilfried Singo','Yves Bissouma'])
  },
  {
    code: 'COD', name: 'Congo DR', flag: '🇨🇩', color: '#007FFF', textColor: '#fff', confederation: 'CAF',
    stickers: makeStickers('COD', ['Leyvin Kayembe','Chancel Mbemba','Marcel Tisserand','Arthur Masuaku','Cédric Bakambu','Yannick Bolasie','Neeskens Kebano','Jordan Ikone','Aaron Wan-Bissaka','Silas Mvumpa','Gaëtan Plet','Théo Bongonda','Dieumerci Mbokani','Samuel Moutoussamy','Bedia Guy','Elia Meschack','Glody Likonza','Christian Luyindama'])
  },
  {
    code: 'COL', name: 'Colômbia', flag: '🇨🇴', color: '#FCD116', textColor: '#003087', confederation: 'CONMEBOL',
    stickers: makeStickers('COL', ['David Ospina','Santiago Arias','Dávinson Sánchez','Jhon Lucumí','Johan Mojica','James Rodríguez','Wilmar Barrios','Mateus Uribe','Luis Díaz','Radamel Falcao','Rafael Santos Borré','Cuadrado','Duván Zapata','Miguel Ángel Borja','Jefferson Lerma','Jhon Arias','Jhon Córdoba','Julián Quiñones'])
  },
  {
    code: 'CPV', name: 'Cabo Verde', flag: '🇨🇻', color: '#003893', textColor: '#fff', confederation: 'CAF',
    stickers: makeStickers('CPV', ['Vozinha','Stopira','Jeffry Fortes','Roberto Lopes','Diney','Ryan Mendes','Garry Rodrigues','Gilson Tavares','Bryan Tavares','Dário Lopes','Jamiro Monteiro','Júlio Tavares','Steven Fortes','Kenny Rocha Santos','Kevin Pina','Fabrício Bruma','João Belo','Marco Soares'])
  },
  {
    code: 'CRO', name: 'Croácia', flag: '🇭🇷', color: '#FF0000', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('CRO', ['Dominik Livaković','Josip Juranović','Duje Ćaleta-Car','Joško Gvardiol','Borna Sosa','Luka Modrić','Marcelo Brozović','Mateo Kovačić','Ivan Perišić','Andrej Kramarić','Bruno Petković','Nikola Vlašić','Mario Pašalić','Mislav Oršić','Luka Ivanušec','Kristijan Jakić','Marko Livaja','Lovro Majer'])
  },
  {
    code: 'CUW', name: 'Curaçao', flag: '🇨🇼', color: '#002B7F', textColor: '#fff', confederation: 'CONCACAF',
    stickers: makeStickers('CUW', ['Eloy Room','Tyronne Ebuehi','Cuco Martina','Rangelo Janga','Leandro Bacuna','Gino van Kessel','Jafar Arias','Daijkevi Stengs','Quincy Promes','Darryl Lachman','Charlton Vicento','Ethan Smeets','Giliano Wijnaldum','Quentin Timber','Daishawn Redan','Shaquille Martina','Cebio Souza','Fernando Troost'])
  },
  {
    code: 'CZE', name: 'Chéquia', flag: '🇨🇿', color: '#D7141A', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('CZE', ['Jiří Pavlenka','Vladimir Coufal','Tomáš Souček','Ondřej Čelůstka','Jan Bořil','Lukáš Provod','Jakub Jankto','Vladimír Darida','Patrik Schick','Adam Hložek','Jan Kuchta','Antonín Barák','Matěj Jurásek','David Jurásek','Martin Vitík','Tomáš Holeš','Jan Laštůvka','Michal Sadílek'])
  },
  {
    code: 'ECU', name: 'Equador', flag: '🇪🇨', color: '#FFD100', textColor: '#003087', confederation: 'CONMEBOL',
    stickers: makeStickers('ECU', ['Hernán Galíndez','Angelo Preciado','Piero Hincapié','Robert Arboleda','Pervis Estupiñán','Carlos Gruezo','Jhegson Méndez','Moisés Caicedo','Gonzalo Plata','Enner Valencia','Michael Estrada','Jeremy Sarmiento','John Yeboah','Diego Palacios','Stiven Salazar','Kendry Páez','Kevin Rodríguez','Alex Arce'])
  },
  {
    code: 'EGY', name: 'Egito', flag: '🇪🇬', color: '#C8102E', textColor: '#fff', confederation: 'CAF',
    stickers: makeStickers('EGY', ['Mohamed El-Shenawy','Ahmed Hegazi','Omar Kamal','Ali Gabr','Omar Abdel-Wahab','Mahmoud Trezeguet','Tarek Hamed','Emam Ashour','Mohamed Salah','Mostafa Mohamed','Ramadan Sobhi','Zizo','Kahraba','Mahmoud Hamada','Hamdi Fathi','Ahmed Abdel-Kader','Ayman Ashraf','Amr El-Sulaya'])
  },
  {
    code: 'ENG', name: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', color: '#012169', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('ENG', ['Jordan Pickford','Kyle Walker','John Stones','Marc Guéhi','Luke Shaw','Declan Rice','Jude Bellingham','Phil Foden','Bukayo Saka','Harry Kane','Marcus Rashford','Cole Palmer','Anthony Gordon','Conor Gallagher','Trent Alexander-Arnold','Aaron Ramsdale','Ollie Watkins','Jarrod Bowen'])
  },
  {
    code: 'ESP', name: 'Espanha', flag: '🇪🇸', color: '#C60B1E', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('ESP', ['Unai Simón','Dani Carvajal','Robin Le Normand','Aymeric Laporte','Alejandro Balde','Pedri','Rodri','Fabián Ruiz','Nico Williams','Lamine Yamal','Álvaro Morata','Mikel Oyarzabal','Fermín López','Dani Olmo','Bryan Gil','Gavi','Marc Cucurella','Aitor Paredes'])
  },
  {
    code: 'FRA', name: 'França', flag: '🇫🇷', color: '#002395', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('FRA', ['Mike Maignan','Lucas Hernández','William Saliba','Dayot Upamecano','Theo Hernández','Aurélien Tchouaméni','N\'Golo Kanté','Adrien Rabiot','Ousmane Dembélé','Kylian Mbappé','Antoine Griezmann','Marcus Thuram','Eduardo Camavinga','Randal Kolo Muani','Warren Zaïre-Emery','Youssouf Fofana','Jonathan Clauss','Benjamin Pavard'])
  },
  {
    code: 'GER', name: 'Alemanha', flag: '🇩🇪', color: '#000000', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('GER', ['Manuel Neuer','Joshua Kimmich','Antonio Rüdiger','Jonathan Tah','David Raum','İlkay Gündoğan','Leon Goretzka','Florian Wirtz','Leroy Sané','Kai Havertz','Jamal Musiala','Thomas Müller','Serge Gnabry','Niclas Füllkrug','Maximilian Mittelstädt','Robert Andrich','Chris Führich','Pascal Groß'])
  },
  {
    code: 'GHA', name: 'Gana', flag: '🇬🇭', color: '#006B3F', textColor: '#fff', confederation: 'CAF',
    stickers: makeStickers('GHA', ['Lawrence Ati-Zigi','Tariq Lamptey','Daniel Amartey','Alexander Djiku','Baba Rahman','Thomas Partey','Iddrisu Baba','Mubarak Wakaso','Mohammed Kudus','Jordan Ayew','André Ayew','Inaki Williams','Salis Abdul Samed','Antoine Semenyo','Kamaldeen Sulemana','Ransford-Yeboah Königsdörffer','Ernest Nuamah','Benjamin Asare'])
  },
  {
    code: 'HAI', name: 'Haiti', flag: '🇭🇹', color: '#00209F', textColor: '#fff', confederation: 'CONCACAF',
    stickers: makeStickers('HAI', ['Johny Placide','Mechack Jérôme','Derrick Étienne','Jean-Eudes Maurice','Frantzdy Pierrot','Duckens Nazon','Wilde-Donald Guerrier','Kervens Belfort','Jeff Louis','Stéphane Ruffier','Carlens Arcus','Oben Vital','Bochum Villeneuve','Wilde Guerrier','Réginal Goreux','Patrice Laderrière','Chery Frantzdy','Frantz Gédéon'])
  },
  {
    code: 'IRN', name: 'Irã', flag: '🇮🇷', color: '#239F40', textColor: '#fff', confederation: 'AFC',
    stickers: makeStickers('IRN', ['Alireza Beiranvand','Sadegh Moharrami','Morteza Pouraliganji','Majid Hosseini','Ehsan Hajsafi','Saeid Ezatolahi','Ahmad Nourollahi','Ali Gholizadeh','Sardar Azmoun','Mehdi Taremi','Allahyar Sayyadmanesh','Milad Sarlak','Karim Ansarifard','Ramin Rezaeian','Omid Ebrahimi','Vahid Amiri','Amirhossein Hosseinzadeh','Shoja Khalilzadeh'])
  },
  {
    code: 'IRQ', name: 'Iraque', flag: '🇮🇶', color: '#007A3D', textColor: '#fff', confederation: 'AFC',
    stickers: makeStickers('IRQ', ['Jalal Hassan','Ali Adnan','Saman Shokor','Ahmed Ibrahim','Rebin Sulaka','Amjed Attwan','Nashat Akram','Saad Abdul Amir','Alaa Abdul Zahra','Hussein Ali','Bashar Resan','Mohanad Abdul Raheem','Aymen Hussein','Shahouk Motashar','Karrar Mohammad','Emad Mohammed','Aziz Kadem','Ahmed Yasin'])
  },
  {
    code: 'JOR', name: 'Jordânia', flag: '🇯🇴', color: '#007A3D', textColor: '#fff', confederation: 'AFC',
    stickers: makeStickers('JOR', ['Yazeed Abulaila','Abdullah Nasur','Bassel Jraidat','Ahmad Saleh','Baha Faisal','Musa Al-Taamari','Yaser Suleiman','Noor Al-Rawabdeh','Yousef Al-Rawashdeh','Omar Al-Jebrin','Ahmad Ibrahim','Hamza Al-Dardour','Zaid Al-Hussain','Saleh Hardal','Ala\'a Al-Amaireh','Ibrahim Saad','Azzam Ashour','Abdallah Deeb'])
  },
  {
    code: 'JPN', name: 'Japão', flag: '🇯🇵', color: '#003087', textColor: '#fff', confederation: 'AFC',
    stickers: makeStickers('JPN', ['Shuichi Gonda','Hiroki Sakai','Maya Yoshida','Ko Itakura','Yuto Nagatomo','Wataru Endo','Hidemasa Morita','Ritsu Doan','Takumi Minamino','Daichi Kamada','Takefusa Kubo','Junya Ito','Ao Tanaka','Kaoru Mitoma','Ayase Ueda','Koki Ogawa','Reo Hatate','Yukinari Sugawara'])
  },
  {
    code: 'KOR', name: 'Coreia do Sul', flag: '🇰🇷', color: '#C60C30', textColor: '#fff', confederation: 'AFC',
    stickers: makeStickers('KOR', ['Kim Seung-gyu','Kim Moon-hwan','Kim Minjae','Jung Seung-hyun','Hong Chul','Jung Woo-young','Lee Jae-sung','Hwang In-beom','Son Heung-min','Hwang Ui-jo','Cho Gue-sung','Na Sang-ho','Lee Kang-in','Kwon Chang-hoon','Yang Hyun-jun','Oh Se-hun','Bae Jun-ho','Kim Young-gwon'])
  },
  {
    code: 'KSA', name: 'Arábia Saudita', flag: '🇸🇦', color: '#006C35', textColor: '#fff', confederation: 'AFC',
    stickers: makeStickers('KSA', ['Mohammed Al-Owais','Saud Abdulhamid','Ali Al-Bulayhi','Abdulelah Al-Amri','Yasir Al-Shahrani','Salman Al-Faraj','Mohammed Kanno','Ali Al-Hassan','Salem Al-Dawsari','Firas Al-Buraikan','Haitham Asiri','Abdullah Al-Hamdan','Khalid Al-Ghannam','Nasser Al-Dawsari','Taiseer Al-Jassam','Riyadh Sharahili','Ahmed Al-Ghamdi','Nawaf Al-Abed'])
  },
  {
    code: 'MAR', name: 'Marrocos', flag: '🇲🇦', color: '#C1272D', textColor: '#fff', confederation: 'CAF',
    stickers: makeStickers('MAR', ['Yassine Bounou','Achraf Hakimi','Romain Saïss','Nayef Aguerd','Noussair Mazraoui','Sofyan Amrabat','Azzedine Ounahi','Ilias Chair','Hakim Ziyech','Youssef En-Nesyri','Zakaria Aboukhlal','Selim Amallah','Abdelhamid Sabiri','Anass Zaroury','Bilal El Khannous','Sofiane Boufal','Yahia Attiyat Allah','Adam Aznou'])
  },
  {
    code: 'MEX', name: 'México', flag: '🇲🇽', color: '#006847', textColor: '#fff', confederation: 'CONCACAF',
    stickers: makeStickers('MEX', ['Guillermo Ochoa','Jorge Sánchez','César Montes','Edson Álvarez','Jesús Gallardo','Andrés Guardado','Héctor Herrera','Orbelín Pineda','Hirving Lozano','Raúl Jiménez','Alexis Vega','Roberto Alvarado','Santiago Giménez','Henry Martín','Chucky Urías','Luis Romo','Julián Araujo','Carlos Antuna'])
  },
  {
    code: 'NED', name: 'Holanda', flag: '🇳🇱', color: '#FF4F00', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('NED', ['Bart Verbruggen','Denzel Dumfries','Virgil van Dijk','Matthijs de Ligt','Nathan Aké','Frenkie de Jong','Tijjani Reijnders','Xavi Simons','Donyell Malen','Cody Gakpo','Memphis Depay','Wout Weghorst','Micky van de Ven','Teun Koopmeiners','Brian Brobbey','Stefan de Vrij','Quinten Timber','Steven Bergwijn'])
  },
  {
    code: 'NOR', name: 'Noruega', flag: '🇳🇴', color: '#EF2B2D', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('NOR', ['Ørjan Nyland','Kristoffer Ajer','Leo Skiri Østigård','Andreas Hanche-Olsen','Fredrik Bjørkan','Sander Berge','Martin Ødegaard','Morten Thorsby','Erling Haaland','Alexander Sørloth','Mohamed Elyounoussi','Ola Solbakken','Patrick Berg','Jørgen Strand Larsen','Kristian Thorstvedt','Elias Solberg','Andreas Linde','Julian Ryerson'])
  },
  {
    code: 'NZL', name: 'Nova Zelândia', flag: '🇳🇿', color: '#000000', textColor: '#fff', confederation: 'OFC',
    stickers: makeStickers('NZL', ['Stefan Marinović','Liberato Cacace','Tommy Smith','Michael Boxall','Bill Tuiloma','Clayton Lewis','Joe Bell','Alex Greive','Chris Wood','Marko Stamenic','Tim Payne','Elijah Just','Calum Henderson','Ben Old','Brody Retallick','Matthew Garbett','Myer Bevan','Kosta Barbarouses'])
  },
  {
    code: 'PAN', name: 'Panamá', flag: '🇵🇦', color: '#D21034', textColor: '#fff', confederation: 'CONCACAF',
    stickers: makeStickers('PAN', ['Luis Mejía','Fidel Escobar','Andrés Andrade','Roderick Miller','Harold Cummings','Aníbal Godoy','Adalberto Carrasquilla','Cristian Martínez','Rolando Blackburn','Ismael Díaz','Edgar Bárcenas','Cecilio Waterman','Gabriel Torres','Abdiel Arroyo','Rodolfo Austin','Jovani Welch','Éric Davis','Alfredo Stephens'])
  },
  {
    code: 'PAR', name: 'Paraguai', flag: '🇵🇾', color: '#D52B1E', textColor: '#fff', confederation: 'CONMEBOL',
    stickers: makeStickers('PAR', ['Antony Silva','Robert Rojas','Omar Alderete','Gustavo Gómez','Fabián Balbuena','Richard Sánchez','Mathías Villasanti','Ángel Romero','Miguel Almirón','Roque Santa Cruz','Antonio Sanabria','Iván Ramírez','Damián Bobadilla','Bernardo Cáceres','Carlos González','Adam Bareiro','Kaku Romero','Alejandro Romero Gamarra'])
  },
  {
    code: 'POR', name: 'Portugal', flag: '🇵🇹', color: '#006600', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('POR', ['Diogo Costa','João Cancelo','Rúben Dias','Pepe','Nuno Mendes','Bernardo Silva','Vitinha','João Palhinha','Bruno Fernandes','Cristiano Ronaldo','Rafael Leão','Pedro Neto','Gonçalo Ramos','Diogo Jota','Otávio','João Félix','Rúben Neves','Matheus Nunes'])
  },
  {
    code: 'QAT', name: 'Catar', flag: '🇶🇦', color: '#8D153A', textColor: '#fff', confederation: 'AFC',
    stickers: makeStickers('QAT', ['Meshaal Barsham','Pedro Miguel','Boualem Khoukhi','Bassam Al-Rawi','Homam Ahmed','Karim Boudiaf','Abdel Aziz Hatem','Akram Afif','Hassan Al-Haydos','Almoez Ali','Ismaeel Mohammad','Assim Madibo','Sultan Al-Brake','Mohammed Muntari','Abdelkarim Hassan','Yusuf Abdurisag','Khalid Muneer','Tarek Salman'])
  },
  {
    code: 'RSA', name: 'África do Sul', flag: '🇿🇦', color: '#007A4D', textColor: '#fff', confederation: 'CAF',
    stickers: makeStickers('RSA', ['Ronwen Williams','Reeve Frosler','Rushine De Reuck','Sifiso Hlanti','Bongani Zungu','Themba Zwane','Percy Tau','Lyle Foster','Lebo Mothiba','Teboho Mokoena','Ethan Nkosi','Mothobi Mvala','Broos Hlongwane','Yusuf Maart','Evidence Makgopa','Khuliso Mudau','Keagan Dolly','Gaston Sirino'])
  },
  {
    code: 'SCO', name: 'Escócia', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', color: '#003865', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('SCO', ['Craig Gordon','Aaron Hickey','Grant Hanley','Scott McKenna','Andrew Robertson','John McGinn','Callum McGregor','Billy Gilmour','Ryan Christie','Che Adams','Lyndon Dykes','Ryan Jack','Kenny McLean','Scott McTominay','Lawrence Shankland','Ryan Gauld','Stuart Armstrong','Liam Kelly'])
  },
  {
    code: 'SEN', name: 'Senegal', flag: '🇸🇳', color: '#00853F', textColor: '#fff', confederation: 'CAF',
    stickers: makeStickers('SEN', ['Édouard Mendy','Bouna Sarr','Kalidou Koulibaly','Abdou Diallo','Saliou Ciss','Idrissa Gueye','Cheikhou Kouyaté','Nampalys Mendy','Sadio Mané','Ismaila Sarr','Boulaye Dia','Nicolas Jackson','Pape Matar Sarr','Lamine Camara','Formose Mendy','Habib Diallo','Iliman Ndiaye','Abdallah Sima'])
  },
  {
    code: 'SUI', name: 'Suíça', flag: '🇨🇭', color: '#FF0000', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('SUI', ['Yann Sommer','Silvan Widmer','Fabian Schär','Manuel Akanji','Ricardo Rodríguez','Granit Xhaka','Remo Freuler','Denis Zakaria','Breel Embolo','Xherdan Shaqiri','Haris Seferović','Nico Elvedi','Djibril Sow','Noah Okafor','Renato Steffen','Michel Aebischer','Kwadwo Duah','Edimilson Fernandes'])
  },
  {
    code: 'SWE', name: 'Suécia', flag: '🇸🇪', color: '#006AA7', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('SWE', ['Robin Olsen','Mikael Lustig','Victor Nilsson Lindelöf','Isak Hien','Ludwig Augustinsson','Albin Ekdal','Dejan Kulusevski','Emil Forsberg','Alexander Isak','Viktor Gyökeres','Anthony Elanga','Mattias Svanberg','Jesper Karlsson','Jens Cajuste','Pontus Jansson','Marcus Danielson','Zlatan Ibrahimović','Samuel Dahl'])
  },
  {
    code: 'TUN', name: 'Tunísia', flag: '🇹🇳', color: '#E70013', textColor: '#fff', confederation: 'CAF',
    stickers: makeStickers('TUN', ['Aymen Dahmen','Mohamed Dhaoui','Yassine Meriah','Montassar Talbi','Ali Maaloul','Ghaylène Chaalali','Ellyes Skhiri','Aïssa Laïdouni','Hannibal Mejbri','Youssef Msakni','Wahbi Khazri','Nizar Issaoui','Ferjani Sassi','Mohamed Ben Romdhane','Hamza Mathlouthi','Naïm Sliti','Syam Ben Youssef','Seifeddine Jaziri'])
  },
  {
    code: 'TUR', name: 'Turquia', flag: '🇹🇷', color: '#E30A17', textColor: '#fff', confederation: 'UEFA',
    stickers: makeStickers('TUR', ['Mert Günok','Zeki Çelik','Merih Demiral','Kaan Ayhan','Ferdi Kadıoğlu','Hakan Çalhanoğlu','Salih Özcan','Orkun Kökçü','Kenan Yıldız','Baris Alper Yilmaz','Arda Güler','Yusuf Yazıcı','Cengiz Ünder','Okay Yokuşlu','Samet Akaydın','İrfan Can Kahveci','Abdülkerim Bardakcı','Çağlar Söyüncü'])
  },
  {
    code: 'URU', name: 'Uruguai', flag: '🇺🇾', color: '#75AADB', textColor: '#fff', confederation: 'CONMEBOL',
    stickers: makeStickers('URU', ['Sergio Rochet','Nahitan Nández','José María Giménez','Ronald Araújo','Matías Viña','Federico Valverde','Rodrigo Bentancur','Manuel Ugarte','Darwin Núñez','Luis Suárez','Facundo Torres','Maximiliano Araújo','Giorgian De Arrascaeta','Edinson Cavani','Agustín Canobbio','Mathías Olivera','Gastón Pereiro','Nicolás De La Cruz'])
  },
  {
    code: 'USA', name: 'Estados Unidos', flag: '🇺🇸', color: '#002868', textColor: '#fff', confederation: 'CONCACAF',
    stickers: makeStickers('USA', ['Matt Turner','Sergiño Dest','Miles Robinson','Walker Zimmerman','Antonee Robinson','Weston McKennie','Tyler Adams','Yunus Musah','Pulisic Christian','Josh Sargent','Brenden Aaronson','Giovanni Reyna','Caden Clark','Ricardo Pepi','Jordan Morris','DeAndre Yedlin','Luca de la Torre','Malik Tillman'])
  },
  {
    code: 'UZB', name: 'Uzbequistão', flag: '🇺🇿', color: '#1EB53A', textColor: '#fff', confederation: 'AFC',
    stickers: makeStickers('UZB', ['Botir Ergashev','Eldor Shomurodov','Sherzod Nasrullayev','Jasur Yakhshiboev','Odil Ahmedov','Akbar Djaksybekov','Jaloliddin Masharipov','Otabek Shukurov','Eldorbek Sobirov','Bobir Abdixoliqov','Jamshid Iskanderov','Farrux Tashkentov','Doniyor Ganiev','Umid Mamanov','Nurillo Tursunov','Islom Kobilov','Sanjar Tursunov','Abbosbek Fayzullaev'])
  },
]

export const ALL_SECTIONS = [FWC_SECTION, ...TEAMS]

export const TOTAL_STICKERS = ALL_SECTIONS.reduce((sum, s) => sum + s.stickers.length, 0)
