const preguntas = [
  // --- ÉPOCA PREHISPÁNICA ---
  {
    pregunta: "¿Cuál es considerada la 'Cultura Madre' de Mesoamérica?",
    opciones: ["Maya", "Olmeca", "Zapoteca", "Teotihuacana"],
    respuestaCorrecta: 1,
    retroalimentacion: "Los Olmecas son considerados la cultura madre por sentar las bases de la escritura, el calendario y la arquitectura en Mesoamérica."
  },
  {
    pregunta: "¿Qué cultura es conocida por sus esculturas de cabezas colosales?",
    opciones: ["Tolteca", "Olmeca", "Mexica", "Maya"],
    respuestaCorrecta: 1,
    retroalimentacion: "Los olmecas esculpieron enormes cabezas de basalto que representaban a sus gobernantes."
  },
  {
    pregunta: "¿En qué periodo se alcanzó el máximo esplendor de la cultura Maya?",
    opciones: ["Preclásico", "Clásico", "Posclásico", "Virreinal"],
    respuestaCorrecta: 1,
    retroalimentacion: "Durante el periodo Clásico (250-900 d.C.), los mayas lograron sus mayores avances científicos y artísticos."
  },
  {
    pregunta: "¿Qué ciudad prehispánica es famosa por las Pirámides del Sol y la Luna?",
    opciones: ["Chichén Itzá", "Monte Albán", "Teotihuacán", "Tula"],
    respuestaCorrecta: 2,
    retroalimentacion: "Teotihuacán fue una de las mayores urbes de la antigüedad, destacando por sus monumentales pirámides."
  },
  {
    pregunta: "¿Cuál era el nombre de la capital del Imperio Mexica?",
    opciones: ["Tenochtitlán", "Tlatelolco", "Texcoco", "Tlacopan"],
    respuestaCorrecta: 0,
    retroalimentacion: "México-Tenochtitlán fue fundada en 1325 sobre un islote en el lago de Texcoco."
  },
  {
    pregunta: "¿Quién era el dios de la guerra de los mexicas?",
    opciones: ["Huitzilopochtli", "Tláloc", "Mictlantecuhtli", "Xipe Tótec"],
    respuestaCorrecta: 0,
    retroalimentacion: "Huitzilopochtli era la deidad principal de los mexicas, quien los guió en su migración hacia el centro de México."
  },
  {
    pregunta: "¿Qué sistema agrícola utilizaban los mexicas para cultivar sobre el lago?",
    opciones: ["Terrazas", "Chinampas", "Roza y quema", "Riego por canales"],
    respuestaCorrecta: 1,
    retroalimentacion: "Las chinampas eran islas artificiales sumamente fértiles que permitieron el sustento de la gran población de Tenochtitlán."
  },
  {
    pregunta: "¿A qué deidad se le conoce como la 'Serpiente Emplumada'?",
    opciones: ["Huitzilopochtli", "Tláloc", "Quetzalcóatl", "Tezcatlipoca"],
    respuestaCorrecta: 2,
    retroalimentacion: "Quetzalcóatl fue una de las deidades más importantes, asociada con la sabiduría, la vida y el viento."
  },
  {
    pregunta: "¿Qué cultura se estableció en el actual estado de Oaxaca y construyó Monte Albán?",
    opciones: ["Mixteca", "Zapoteca", "Totonaca", "Huasteca"],
    respuestaCorrecta: 1,
    retroalimentacion: "Los zapotecas fundaron Monte Albán, convirtiéndolo en su centro político y religioso principal."
  },
  {
    pregunta: "¿Cuál era el principal cultivo y base de la dieta en Mesoamérica?",
    opciones: ["Trigo", "Arroz", "Maíz", "Cebada"],
    respuestaCorrecta: 2,
    retroalimentacion: "El maíz no solo era el alimento básico, sino que tenía un profundo significado religioso y cosmogónico."
  },
  {
    pregunta: "¿Qué juego ritual tenía connotaciones religiosas y astronómicas en Mesoamérica?",
    opciones: ["Patolli", "Juego de Pelota", "Cacería", "Lucha de guerreros"],
    respuestaCorrecta: 1,
    retroalimentacion: "El juego de pelota simbolizaba el movimiento de los astros y el mantenimiento del orden cósmico."
  },

  // --- VIRREINATO DE LA NUEVA ESPAÑA ---
  {
    pregunta: "¿Qué enfermedad europea diezmó a la población indígena durante la conquista?",
    opciones: ["Peste Negra", "Viruela", "Gripe española", "Malaria"],
    respuestaCorrecta: 1,
    retroalimentacion: "La viruela fue un factor biológico decisivo que debilitó la resistencia de los pueblos indígenas."
  },
  {
    pregunta: "¿Quién fue el primer virrey de la Nueva España?",
    opciones: ["Hernán Cortés", "Antonio de Mendoza", "Luis de Velasco", "Juan O'Donojú"],
    respuestaCorrecta: 1,
    retroalimentacion: "Antonio de Mendoza y Pacheco fue nombrado primer virrey en 1535 para representar la autoridad de la Corona Española."
  },
  {
    pregunta: "¿Cuál era la principal actividad económica durante el Virreinato?",
    opciones: ["La industria textil", "La ganadería", "La minería", "El comercio digital"],
    respuestaCorrecta: 2,
    retroalimentacion: "La extracción de metales preciosos, especialmente la plata, fue el motor de la economía novohispana."
  },
  {
    pregunta: "¿Cómo se le llamaba a los hijos de españoles nacidos en América?",
    opciones: ["Peninsulares", "Mestizos", "Criollos", "Castizos"],
    respuestaCorrecta: 2,
    retroalimentacion: "Los criollos eran hijos de españoles nacidos en Nueva España; gozaban de privilegios pero no podían ocupar los cargos más altos del gobierno."
  },
  {
    pregunta: "¿Qué institución controlaba el comercio entre España y sus colonias?",
    opciones: ["La Real Audiencia", "La Casa de Contratación de Sevilla", "El Tribunal del Santo Oficio", "El Consejo de Indias"],
    respuestaCorrecta: 1,
    retroalimentacion: "La Casa de Contratación regulaba el flujo de mercancías y personas entre la metrópoli y América."
  },
  {
    pregunta: "¿Cuál era la función de la Real Audiencia?",
    opciones: ["Organizar fiestas", "Administrar justicia y asesorar al virrey", "Recaudar impuestos", "Evangelizar"],
    respuestaCorrecta: 1,
    retroalimentacion: "Era el máximo tribunal de justicia en el virreinato y asumía el gobierno en ausencia del virrey."
  },
  {
    pregunta: "¿Cuál fue la función principal de la Inquisición en la Nueva España?",
    opciones: ["Cobrar impuestos", "Educar a los indígenas", "Perseguir la herejía y delitos contra la fe", "Organizar el ejército"],
    respuestaCorrecta: 2,
    retroalimentacion: "El Tribunal del Santo Oficio se encargaba de vigilar la ortodoxia católica y castigar prácticas consideradas heréticas."
  },
  {
    pregunta: "¿A qué orden religiosa se le atribuye la labor educativa más importante en el siglo XVIII?",
    opciones: ["Franciscanos", "Dominicos", "Jesuitas", "Agustinos"],
    respuestaCorrecta: 2,
    retroalimentacion: "Los Jesuitas destacaron por su labor educativa y científica hasta su expulsión en 1767."
  },
  {
    pregunta: "¿Quién fue la 'Décima Musa', destacada literata del periodo barroco novohispano?",
    opciones: ["Josefa Ortiz de Domínguez", "Sor Juana Inés de la Cruz", "Leona Vicario", "Güera Rodríguez"],
    respuestaCorrecta: 1,
    retroalimentacion: "Sor Juana Inés de la Cruz es considerada una de las máximas exponentes de la literatura en español."
  },
  {
    pregunta: "¿Qué eran las 'Reformas Borbónicas'?",
    opciones: ["Leyes para independizar México", "Cambios administrativos y económicos para aumentar el control real", "Tratados de paz con Francia", "Reformas a la iglesia indígena"],
    respuestaCorrecta: 1,
    retroalimentacion: "Implementadas a finales del siglo XVIII, buscaban modernizar el imperio y extraer más recursos de las colonias."
  },
  {
    pregunta: "¿Qué nombre recibía el sistema de reparto de tierras e indígenas a los conquistadores?",
    opciones: ["Ejido", "Hacienda", "Encomienda", "Calpulli"],
    respuestaCorrecta: 2,
    retroalimentacion: "La encomienda permitía al español recibir tributo y trabajo de los indígenas a cambio de 'protección' y evangelización."
  },
  {
    pregunta: "¿Cuál fue el puerto más importante del Pacífico para el comercio con Asia?",
    opciones: ["Veracruz", "Acapulco", "Mazatlán", "San Blas"],
    respuestaCorrecta: 1,
    retroalimentacion: "Acapulco era la base del Galeón de Manila (Nao de China), que conectaba a Nueva España con las Filipinas."
  },
  {
    pregunta: "¿Qué era el 'Galeón de Manila'?",
    opciones: ["Un barco pirata", "La ruta comercial entre Acapulco y Filipinas", "Un tratado de paz", "Una fortaleza en Manila"],
    respuestaCorrecta: 1,
    retroalimentacion: "Durante 250 años, este barco trajo especias, sedas y porcelana de Asia a América a cambio de plata."
  },

  // --- INDEPENDENCIA ---
  {
    pregunta: "¿En qué ciudad se inició la conspiración de 1810 contra el gobierno virreinal?",
    opciones: ["Ciudad de México", "Valladolid", "Querétaro", "San Miguel el Grande"],
    respuestaCorrecta: 2,
    retroalimentacion: "La conspiración de Querétaro, en casa de los corregidores, fue el germen directo del movimiento insurgente."
  },
  {
    pregunta: "¿Quién escribió 'Sentimientos de la Nación'?",
    opciones: ["Miguel Hidalgo", "José María Morelos y Pavón", "Vicente Guerrero", "Ignacio Allende"],
    respuestaCorrecta: 1,
    retroalimentacion: "Morelos presentó este documento en el Congreso de Chilpancingo en 1813, donde planteaba la independencia total."
  },
  {
    pregunta: "¿Qué documento reconoció formalmente la Independencia de México por parte del último Jefe Político Superior?",
    opciones: ["Plan de Iguala", "Tratados de Córdoba", "Constitución de Cádiz", "Acta de Independencia"],
    respuestaCorrecta: 1,
    retroalimentacion: "Los Tratados de Córdoba fueron firmados por Agustín de Iturbide y Juan O'Donojú en agosto de 1821."
  },
  {
    pregunta: "¿Qué documento formalizó la Independencia de México el 28 de septiembre de 1821?",
    opciones: ["Tratados de Córdoba", "Acta de Independencia del Imperio Mexicano", "Plan de Iguala", "Constitución de 1824"],
    respuestaCorrecta: 1,
    retroalimentacion: "El Acta de Independencia del Imperio Mexicano fue redactada por la Junta Soberana tras la entrada del Ejército Trigarante."
  },

  // --- SIGLO XIX: FORMACIÓN DEL ESTADO ---
  {
    pregunta: "¿Cuál fue la primera forma de gobierno que adoptó México al independizarse?",
    opciones: ["República Federal", "República Centralista", "Monarquía Constitucional", "Dictadura"],
    respuestaCorrecta: 2,
    retroalimentacion: "México inició como una monarquía constitucional bajo el mando de Agustín de Iturbide (Primer Imperio)."
  },
  {
    pregunta: "¿Qué plan proclamó Antonio López de Santa Anna en 1822 para derrocar a Iturbide?",
    opciones: ["Plan de Casa Mata", "Plan de Ayutla", "Plan de Tuxtepec", "Plan de San Luis"],
    respuestaCorrecta: 0,
    retroalimentacion: "El Plan de Casa Mata exigía la reinstalación del Congreso y el fin del Imperio de Iturbide."
  },
  {
    pregunta: "¿Quién fue el primer vicepresidente de México?",
    opciones: ["Vicente Guerrero", "Nicolás Bravo", "Valentín Gómez Farías", "Anastasio Bustamante"],
    respuestaCorrecta: 1,
    retroalimentacion: "Nicolás Bravo acompañó a Guadalupe Victoria como el primer vicepresidente de la nación."
  },
  {
    pregunta: "¿En qué año se promulgó la primera Constitución Federal de México?",
    opciones: ["1821", "1836", "1824", "1857"],
    respuestaCorrecta: 2,
    retroalimentacion: "La Constitución de 1824 estableció oficialmente la República Federal y dividió al país en estados soberanos."
  },
  {
    pregunta: "¿Cuál fue el principal conflicto que causó la guerra contra Texas en 1836?",
    opciones: ["La abolición de la esclavitud", "El cambio al centralismo", "La religión católica", "Todas las anteriores"],
    respuestaCorrecta: 3,
    retroalimentacion: "Texas se rebeló debido al centralismo de Santa Anna, la prohibición de la esclavitud y las diferencias culturales."
  },
  {
    pregunta: "¿Qué nombre recibieron las leyes constitucionales de 1836 que establecieron el centralismo?",
    opciones: ["Leyes de Reforma", "Las Siete Leyes", "Bases Orgánicas", "Sentimientos de la Nación"],
    respuestaCorrecta: 1,
    retroalimentacion: "Las Siete Leyes sustituyeron a la Constitución de 1824, eliminando la autonomía de los estados."
  },
  {
    pregunta: "¿A qué conflicto se le conoce popularmente como la 'Guerra de los Pasteles'?",
    opciones: ["Primera Intervención Francesa", "Guerra contra Estados Unidos", "Revolución de Ayutla", "Intervención de 1862"],
    respuestaCorrecta: 0,
    retroalimentacion: "Ocurrió en 1838 debido a reclamaciones económicas de ciudadanos franceses, incluyendo un pastelero."
  },
  {
    pregunta: "¿Qué territorio perdió México tras el Tratado de Guadalupe Hidalgo en 1848?",
    opciones: ["Texas solamente", "Soconusco", "Alta California, Nuevo México y Arizona", "La Mesilla"],
    respuestaCorrecta: 2,
    retroalimentacion: "México cedió más de la mitad de su territorio tras la derrota militar frente a Estados Unidos."
  },
  {
    pregunta: "¿Qué presidente vendió el territorio de 'La Mesilla' a Estados Unidos en 1853?",
    opciones: ["Benito Juárez", "Antonio López de Santa Anna", "Mariano Arista", "Lucas Alamán"],
    respuestaCorrecta: 1,
    retroalimentacion: "Santa Anna vendió este territorio por 10 millones de dólares durante su última dictadura."
  },
  {
    pregunta: "¿Cuál era el objetivo principal del Plan de Ayutla de 1854?",
    opciones: ["Derrocar a Santa Anna", "Expulsar a los franceses", "Proclamar a Juárez", "Separar la Iglesia del Estado"],
    respuestaCorrecta: 0,
    retroalimentacion: "El Plan de Ayutla, liderado por Juan Álvarez, buscaba terminar con la dictadura de 'Su Alteza Serenísima'."
  },
  {
    pregunta: "¿Quién fue el general mexicano que comandó la victoria en la Batalla de Puebla en 1862?",
    opciones: ["Porfirio Díaz", "Ignacio Zaragoza", "Mariano Escobedo", "Miguel Miramón"],
    respuestaCorrecta: 1,
    retroalimentacion: "Ignacio Zaragoza lideró al Ejército de Oriente contra las tropas de Napoleón III."
  },
  {
    pregunta: "¿Qué archiduque austriaco fue coronado emperador de México en 1864?",
    opciones: ["Francisco José I", "Maximiliano de Habsburgo", "Fernando VII", "Luis Napoleón"],
    respuestaCorrecta: 1,
    retroalimentacion: "Maximiliano aceptó la corona ofrecida por los conservadores bajo los Tratados de Miramar."
  },

  // --- REVOLUCIÓN Y SIGLO XX ---
  {
    pregunta: "¿Qué plan proclamado en 1911 exigía la restitución de tierras a los campesinos y desconocía a Madero?",
    opciones: ["Plan de San Luis", "Plan de Ayala", "Plan de Guadalupe", "Plan de la Noria"],
    respuestaCorrecta: 1,
    retroalimentacion: "El Plan de Ayala fue proclamado por Emiliano Zapata el 28 de noviembre de 1911, bajo el lema 'Tierra y Libertad'."
  },
  {
    pregunta: "¿Quién promulgó la Constitución Política de los Estados Unidos Mexicanos en 1917?",
    opciones: ["Álvaro Obregón", "Francisco Villa", "Venustiano Carranza", "Plutarco Elías Calles"],
    respuestaCorrecta: 2,
    retroalimentacion: "Venustiano Carranza, como Primer Jefe del Ejército Constitucionalista, promulgó la actual Constitución en Querétaro."
  },
  {
    pregunta: "¿En qué año se fundó la Secretaría de Educación Pública (SEP)?",
    opciones: ["1917", "1921", "1929", "1934"],
    respuestaCorrecta: 1,
    retroalimentacion: "La SEP fue creada en 1921 bajo el impulso de José Vasconcelos durante el gobierno de Álvaro Obregón."
  },
  {
    pregunta: "¿Quién fue el primer secretario de Educación Pública y lanzó las misiones culturales?",
    opciones: ["Gabino Barreda", "Justo Sierra", "José Vasconcelos", "Jaime Torres Bodet"],
    respuestaCorrecta: 2,
    retroalimentacion: "José Vasconcelos impulsó la alfabetización masiva y el muralismo a través de la SEP."
  },
  {
    pregunta: "¿Qué institución financiera fue creada en 1925 para regular la moneda y el crédito?",
    opciones: ["Nacional Financiera", "Banco de México", "Banobras", "Banco Agrícola"],
    respuestaCorrecta: 1,
    retroalimentacion: "El Banco de México (Banxico) fue fundado por Plutarco Elías Calles para centralizar la emisión de billetes."
  },
  {
    pregunta: "¿Cómo se le conoce al periodo (1928-1934) donde Plutarco Elías Calles ejercía el poder tras bambalinas?",
    opciones: ["El Porfiriato", "El Maximato", "El Cardenismo", "El Milagro Mexicano"],
    respuestaCorrecta: 1,
    retroalimentacion: "El Maximato recibe su nombre del título 'Jefe Máximo de la Revolución' que ostentaba Calles."
  },
  {
    pregunta: "¿Qué partido político fundó Plutarco Elías Calles en 1929 para institucionalizar la Revolución?",
    opciones: ["PRM", "PRI", "PNR", "PAN"],
    respuestaCorrecta: 2,
    retroalimentacion: "El Partido Nacional Revolucionario (PNR) fue el primer antecedente directo del actual PRI."
  },
  {
    pregunta: "¿Qué conflicto armado (1926-1929) enfrentó al Estado con la Iglesia Católica?",
    opciones: ["Guerra de Reforma", "Guerra Cristera", "Revolución de Agua Prieta", "Rebelión del Yaqui"],
    respuestaCorrecta: 1,
    retroalimentacion: "La Guerra Cristera surgió por la aplicación estricta de los artículos constitucionales que limitaban el culto religioso."
  },
  {
    pregunta: "¿Durante qué gobierno se repartieron más de 18 millones de hectáreas de tierra a través del ejido?",
    opciones: ["Álvaro Obregón", "Lázaro Cárdenas", "Manuel Ávila Camacho", "Adolfo Ruiz Cortines"],
    respuestaCorrecta: 1,
    retroalimentacion: "Lázaro Cárdenas impulsó una reforma agraria profunda, creando ejidos colectivos como el de La Laguna."
  },
  {
    pregunta: "¿En qué fecha se decretó la Expropiación Petrolera?",
    opciones: ["20 de noviembre de 1910", "18 de marzo de 1938", "5 de febrero de 1917", "1 de mayo de 1940"],
    respuestaCorrecta: 1,
    retroalimentacion: "Lázaro Cárdenas nacionalizó los bienes de las compañías petroleras extranjeras que se negaban a cumplir fallos laborales."
  },
  {
    pregunta: "¿Qué institución educativa superior fue fundada en 1936 por Lázaro Cárdenas?",
    opciones: ["UNAM", "Instituto Politécnico Nacional (IPN)", "ITAM", "Colegio de México"],
    respuestaCorrecta: 1,
    retroalimentacion: "El IPN fue creado para impulsar el desarrollo técnico e industrial del país."
  },

  // --- MÉXICO CONTEMPORÁNEO (1970 - PRESENTE) ---
  {
    pregunta: "¿Qué modelo económico implementó Luis Echeverría para sustituir al Desarrollo Estabilizador?",
    opciones: ["Neoliberalismo", "Desarrollo Compartido", "Sustitución de Importaciones", "Milagro Mexicano"],
    respuestaCorrecta: 1,
    retroalimentacion: "El Desarrollo Compartido (1970-1976) buscaba que el Estado interviniera más en la economía para reducir la desigualdad social."
  },
  {
    pregunta: "¿Qué institución de vivienda para trabajadores fue creada en 1972?",
    opciones: ["FOVISSSTE", "CONASUPO", "INFONAVIT", "IMSS"],
    respuestaCorrecta: 2,
    retroalimentacion: "El INFONAVIT fue fundado en 1972 para cumplir con el derecho constitucional de los trabajadores a una vivienda digna."
  },
  {
    pregunta: "¿Qué evento trágico ocurrió el 10 de junio de 1971 contra una manifestación estudiantil?",
    opciones: ["Matanza de Tlatelolco", "La Decena Trágica", "El Halconazo", "Acteal"],
    respuestaCorrecta: 2,
    retroalimentacion: "El Halconazo o Matanza de Corpus Christi fue la represión violenta de una marcha estudiantil por un grupo paramilitar llamado 'Los Halcones'."
  },
  {
    pregunta: "¿Qué presidente es recordado por la frase 'Defenderé el peso como un perro'?",
    opciones: ["Miguel de la Madrid", "José López Portillo", "Luis Echeverría", "Carlos Salinas"],
    respuestaCorrecta: 1,
    retroalimentacion: "José López Portillo la pronunció poco antes de la gran devaluación y la crisis económica de 1982."
  },
  {
    pregunta: "¿En qué año se nacionalizó la banca mexicana por decreto presidencial?",
    opciones: ["1976", "1988", "1982", "1994"],
    respuestaCorrecta: 2,
    retroalimentacion: "López Portillo nacionalizó la banca el 1 de septiembre de 1982, en su último informe de gobierno, debido a la fuga de capitales."
  },
  {
    pregunta: "¿Qué desastre natural sacudió a la Ciudad de México el 19 de septiembre de 1985?",
    opciones: ["La inundación del centro", "El Terremoto de 8.1 grados", "La explosión de San Juanico", "Un huracán categoría 5"],
    respuestaCorrecta: 1,
    retroalimentacion: "El terremoto de 1985 marcó un hito en la historia social de México, propiciando el nacimiento de la sociedad civil organizada."
  },
  {
    pregunta: "¿Qué organismo internacional de comercio se unió México en 1986?",
    opciones: ["OCDE", "GATT (ahora OMC)", "OEA", "Mercosur"],
    respuestaCorrecta: 1,
    retroalimentacion: "La entrada al GATT marcó el inicio formal de la apertura comercial y el fin del proteccionismo en México."
  },
  {
    pregunta: "¿Quién fundó el Frente Democrático Nacional para las elecciones de 1988?",
    opciones: ["Cuauhtémoc Cárdenas", "Manuel Clouthier", "Vicente Fox", "Porfirio Muñoz Ledo"],
    respuestaCorrecta: 0,
    retroalimentacion: "Cuauhtémoc Cárdenas encabezó este frente tras romper con el PRI, desafiando el sistema de partido hegemónico."
  },
  {
    pregunta: "¿Qué programa social fue la bandera del gobierno de Carlos Salinas de Gortari?",
    opciones: ["Oportunidades", "Progresa", "Solidaridad", "Bienestar"],
    respuestaCorrecta: 2,
    retroalimentacion: "El Programa Nacional de Solidaridad (PRONASOL) buscaba combatir la pobreza mediante la participación comunitaria."
  },
  {
    pregunta: "¿En qué fecha entró en vigor el Tratado de Libre Comercio de América del Norte (TLCAN)?",
    opciones: ["1 de diciembre de 1988", "1 de enero de 1994", "5 de mayo de 1992", "20 de noviembre de 1993"],
    respuestaCorrecta: 1,
    retroalimentacion: "El TLCAN entró en vigor el mismo día que inició el levantamiento del EZLN en Chiapas."
  }
];