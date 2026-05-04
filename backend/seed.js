require('dotenv').config();
const mongoose = require('mongoose');
const Book = require('./models/Book');

const libros = [
  // ── LITERATURA CLÁSICA ──────────────────────────────────────────
  { titulo: 'Cien años de soledad',         autor: 'Gabriel García Márquez',  isbn: '978-0307474728', categoria: 'Literatura',       cantidad: 4, disponible: true,  descripcion: 'La historia de la familia Buendía a lo largo de siete generaciones en el pueblo ficticio de Macondo.' },
  { titulo: 'El amor en los tiempos del cólera', autor: 'Gabriel García Márquez', isbn: '978-0307389732', categoria: 'Literatura',  cantidad: 3, disponible: true,  descripcion: 'Una historia de amor que abarca más de cincuenta años en el Caribe colombiano.' },
  { titulo: 'Don Quijote de la Mancha',     autor: 'Miguel de Cervantes',     isbn: '978-8467032109', categoria: 'Clásico',          cantidad: 2, disponible: true,  descripcion: 'Las aventuras del ingenioso hidalgo Alonso Quijano, quien enloquece leyendo libros de caballería.' },
  { titulo: 'La Odisea',                    autor: 'Homero',                  isbn: '978-8424922580', categoria: 'Clásico',          cantidad: 2, disponible: true,  descripcion: 'El viaje de regreso de Odiseo tras la guerra de Troya, lleno de aventuras y peligros.' },
  { titulo: 'La Ilíada',                    autor: 'Homero',                  isbn: '978-8420671390', categoria: 'Clásico',          cantidad: 2, disponible: false, descripcion: 'Poema épico griego sobre los últimos días de la Guerra de Troya.' },
  { titulo: 'Crimen y castigo',             autor: 'Fiódor Dostoyevski',      isbn: '978-8491051459', categoria: 'Clásico',          cantidad: 3, disponible: true,  descripcion: 'Un estudiante comete un asesinato y lucha con su conciencia en la Rusia zarista.' },
  { titulo: 'El idiota',                    autor: 'Fiódor Dostoyevski',      isbn: '978-8491052036', categoria: 'Clásico',          cantidad: 2, disponible: true,  descripcion: 'Un hombre bondadoso y epiléptico regresa a Rusia y enfrenta la corrupción de la sociedad.' },
  { titulo: 'Ana Karenina',                 autor: 'León Tolstói',            isbn: '978-8491051855', categoria: 'Clásico',          cantidad: 3, disponible: true,  descripcion: 'Una noble rusa abandona su matrimonio por un apasionado amor con consecuencias trágicas.' },
  { titulo: 'Guerra y paz',                 autor: 'León Tolstói',            isbn: '978-8467038804', categoria: 'Clásico',          cantidad: 2, disponible: false, descripcion: 'Novela épica sobre la invasión napoleónica de Rusia vista a través de cinco familias aristocráticas.' },
  { titulo: 'Madame Bovary',                autor: 'Gustave Flaubert',        isbn: '978-8491050117', categoria: 'Clásico',          cantidad: 2, disponible: true,  descripcion: 'Una mujer casada en la Francia rural busca escapar su aburrida vida a través del romance.' },

  // ── LITERATURA LATINOAMERICANA ──────────────────────────────────
  { titulo: 'El túnel',                     autor: 'Ernesto Sábato',          isbn: '978-8432208898', categoria: 'Literatura',       cantidad: 3, disponible: true,  descripcion: 'Un pintor obsesivo narra el crimen que cometió, explorando la soledad y la locura.' },
  { titulo: 'Rayuela',                      autor: 'Julio Cortázar',          isbn: '978-8437604572', categoria: 'Literatura',       cantidad: 3, disponible: true,  descripcion: 'Novela experimental que puede leerse en múltiples órdenes, sobre un argentino en París.' },
  { titulo: 'La casa de los espíritus',     autor: 'Isabel Allende',          isbn: '978-8401352393', categoria: 'Literatura',       cantidad: 4, disponible: true,  descripcion: 'Saga familiar que recorre tres generaciones de mujeres en Chile durante el siglo XX.' },
  { titulo: 'Pedro Páramo',                 autor: 'Juan Rulfo',              isbn: '978-9684060753', categoria: 'Literatura',       cantidad: 2, disponible: true,  descripcion: 'Un hombre viaja a Comala en busca de su padre y encuentra un pueblo lleno de muertos.' },
  { titulo: 'El señor Presidente',          autor: 'Miguel Ángel Asturias',   isbn: '978-8437602745', categoria: 'Literatura',       cantidad: 2, disponible: false, descripcion: 'Retrato de una dictadura latinoamericana y el terror que ejerce sobre sus ciudadanos.' },
  { titulo: 'Ficciones',                    autor: 'Jorge Luis Borges',       isbn: '978-8420633138', categoria: 'Literatura',       cantidad: 3, disponible: true,  descripcion: 'Colección de cuentos fantásticos que exploran laberintos, espejos y mundos imaginarios.' },
  { titulo: 'El Aleph',                     autor: 'Jorge Luis Borges',       isbn: '978-8420633145', categoria: 'Literatura',       cantidad: 3, disponible: true,  descripcion: 'Cuentos que giran en torno a un punto del espacio que contiene todos los demás puntos.' },
  { titulo: 'La vorágine',                  autor: 'José Eustasio Rivera',    isbn: '978-9582803438', categoria: 'Literatura',       cantidad: 2, disponible: true,  descripcion: 'Novela colombiana sobre un poeta que se pierde en la selva amazónica.' },
  { titulo: 'Crónica de una muerte anunciada', autor: 'Gabriel García Márquez', isbn: '978-0307387134', categoria: 'Literatura',    cantidad: 4, disponible: true,  descripcion: 'Toda una aldea sabe que van a matar a Santiago Nasar, pero nadie hace nada para evitarlo.' },
  { titulo: 'El coronel no tiene quien le escriba', autor: 'Gabriel García Márquez', isbn: '978-0307476999', categoria: 'Literatura', cantidad: 3, disponible: true, descripcion: 'Un coronel anciano espera durante 15 años una pensión del gobierno que nunca llega.' },

  // ── CIENCIA FICCIÓN ─────────────────────────────────────────────
  { titulo: '1984',                         autor: 'George Orwell',           isbn: '978-0451524935', categoria: 'Ciencia Ficción',  cantidad: 5, disponible: true,  descripcion: 'Una distopía donde el Gran Hermano vigila a todos los ciudadanos en un estado totalitario.' },
  { titulo: 'Un mundo feliz',               autor: 'Aldous Huxley',           isbn: '978-8497597548', categoria: 'Ciencia Ficción',  cantidad: 3, disponible: true,  descripcion: 'Un futuro aparentemente perfecto donde los humanos son condicionados para ser felices y obedecer.' },
  { titulo: 'Fahrenheit 451',               autor: 'Ray Bradbury',            isbn: '978-1451673319', categoria: 'Ciencia Ficción',  cantidad: 4, disponible: true,  descripcion: 'En un futuro donde los libros están prohibidos, un bombero empieza a cuestionarlo todo.' },
  { titulo: 'Dune',                         autor: 'Frank Herbert',           isbn: '978-0441013593', categoria: 'Ciencia Ficción',  cantidad: 3, disponible: false, descripcion: 'En un desértico planeta intergaláctico, un joven se convierte en líder de su pueblo.' },
  { titulo: 'Fundación',                    autor: 'Isaac Asimov',            isbn: '978-8497595032', categoria: 'Ciencia Ficción',  cantidad: 3, disponible: true,  descripcion: 'Un matemático predice la caída de la civilización galáctica e intenta acortar la era oscura.' },
  { titulo: 'El fin de la eternidad',       autor: 'Isaac Asimov',            isbn: '978-8497597012', categoria: 'Ciencia Ficción',  cantidad: 2, disponible: true,  descripcion: 'Una organización viaja en el tiempo para cambiar eventos históricos y minimizar el sufrimiento.' },
  { titulo: 'Neuromante',                   autor: 'William Gibson',          isbn: '978-8498005042', categoria: 'Ciencia Ficción',  cantidad: 2, disponible: true,  descripcion: 'Novela fundacional del ciberpunk, sobre un hacker contratado para una misión en el ciberespacio.' },
  { titulo: 'Solaris',                      autor: 'Stanisław Lem',           isbn: '978-8435018289', categoria: 'Ciencia Ficción',  cantidad: 2, disponible: false, descripcion: 'Científicos en una estación espacial tratan de comunicarse con un océano consciente en otro planeta.' },
  { titulo: 'El juego de Ender',            autor: 'Orson Scott Card',        isbn: '978-8498890174', categoria: 'Ciencia Ficción',  cantidad: 3, disponible: true,  descripcion: 'Un niño genio es entrenado desde pequeño para liderar la guerra de la humanidad contra los insectores.' },
  { titulo: 'Crónicas marcianas',           autor: 'Ray Bradbury',            isbn: '978-8435018425', categoria: 'Ciencia Ficción',  cantidad: 3, disponible: true,  descripcion: 'Relatos poéticos sobre la colonización humana de Marte y el destino de sus habitantes.' },

  // ── FANTASÍA ────────────────────────────────────────────────────
  { titulo: 'El señor de los anillos: La comunidad del anillo', autor: 'J.R.R. Tolkien', isbn: '978-8445071405', categoria: 'Fantasía', cantidad: 4, disponible: true, descripcion: 'Un hobbit hereda un anillo mágico y debe destruirlo para salvar la Tierra Media.' },
  { titulo: 'El Hobbit',                    autor: 'J.R.R. Tolkien',          isbn: '978-8445073919', categoria: 'Fantasía',         cantidad: 5, disponible: true,  descripcion: 'Bilbo Bolsón emprende una aventura con enanos y un mago para recuperar un tesoro guardado por un dragón.' },
  { titulo: 'Harry Potter y la piedra filosofal', autor: 'J.K. Rowling',      isbn: '978-8498383362', categoria: 'Fantasía',         cantidad: 5, disponible: true,  descripcion: 'Un niño huérfano descubre que es un mago y comienza sus estudios en Hogwarts.' },
  { titulo: 'Harry Potter y la cámara secreta', autor: 'J.K. Rowling',        isbn: '978-8498383379', categoria: 'Fantasía',         cantidad: 4, disponible: true,  descripcion: 'Harry regresa a Hogwarts y debe enfrentar un misterio que está petrificando a los estudiantes.' },
  { titulo: 'Las crónicas de Narnia',       autor: 'C.S. Lewis',              isbn: '978-8408163800', categoria: 'Fantasía',         cantidad: 3, disponible: false, descripcion: 'Cuatro hermanos descubren un mundo mágico a través de un armario y deben salvar a Narnia.' },
  { titulo: 'El nombre del viento',         autor: 'Patrick Rothfuss',        isbn: '978-8401337796', categoria: 'Fantasía',         cantidad: 3, disponible: true,  descripcion: 'La historia de Kvothe, el mago más legendario de su época, narrada en sus propias palabras.' },
  { titulo: 'Juego de tronos',              autor: 'George R.R. Martin',      isbn: '978-8496587557', categoria: 'Fantasía',         cantidad: 4, disponible: true,  descripcion: 'Nobles familias luchan por el control del Trono de Hierro en un mundo de magia e intriga.' },
  { titulo: 'Eragon',                       autor: 'Christopher Paolini',     isbn: '978-8415729204', categoria: 'Fantasía',         cantidad: 3, disponible: true,  descripcion: 'Un joven granjero encuentra un huevo de dragón y se convierte en el último jinete.' },

  // ── MISTERIO Y THRILLER ─────────────────────────────────────────
  { titulo: 'El código Da Vinci',           autor: 'Dan Brown',               isbn: '978-0307474278', categoria: 'Thriller',         cantidad: 5, disponible: true,  descripcion: 'Un simbólogo descubre una conspiración religiosa oculta en las obras de Leonardo Da Vinci.' },
  { titulo: 'Ángeles y demonios',           autor: 'Dan Brown',               isbn: '978-0671027360', categoria: 'Thriller',         cantidad: 4, disponible: true,  descripcion: 'Robert Langdon investiga el secuestro de un científico y una conspiración dentro del Vaticano.' },
  { titulo: 'Los hombres que no amaban a las mujeres', autor: 'Stieg Larsson', isbn: '978-8423343287', categoria: 'Thriller',       cantidad: 3, disponible: false, descripcion: 'Un periodista y una hacker investigan la desaparición de una mujer cuarenta años atrás.' },
  { titulo: 'Asesinato en el Orient Express', autor: 'Agatha Christie',       isbn: '978-0062693662', categoria: 'Misterio',         cantidad: 3, disponible: true,  descripcion: 'Hercules Poirot debe resolver un asesinato cometido en un tren bloqueado por la nieve.' },
  { titulo: 'Diez negritos',                autor: 'Agatha Christie',         isbn: '978-8467230833', categoria: 'Misterio',         cantidad: 3, disponible: true,  descripcion: 'Diez personas son invitadas a una isla y comienzan a morir una a una sin explicación.' },
  { titulo: 'El nombre de la rosa',         autor: 'Umberto Eco',             isbn: '978-8408163824', categoria: 'Misterio',         cantidad: 2, disponible: true,  descripcion: 'Un monje investiga una serie de muertes en una abadía medieval que esconde un oscuro secreto.' },
  { titulo: 'Rebecca',                      autor: 'Daphne du Maurier',       isbn: '978-0380730407', categoria: 'Misterio',         cantidad: 2, disponible: true,  descripcion: 'Una joven se casa con un viudo aristocrático y vive bajo la sombra de su misteriosa primera esposa.' },

  // ── HISTORIA Y BIOGRAFÍA ────────────────────────────────────────
  { titulo: 'Sapiens: De animales a dioses', autor: 'Yuval Noah Harari',      isbn: '978-8499926223', categoria: 'Historia',         cantidad: 4, disponible: true,  descripcion: 'Una breve historia de la humanidad desde los primeros homínidos hasta la actualidad.' },
  { titulo: 'Homo Deus',                    autor: 'Yuval Noah Harari',       isbn: '978-8499926780', categoria: 'Historia',         cantidad: 3, disponible: true,  descripcion: 'Una visión del futuro de la humanidad y los nuevos desafíos que enfrentará.' },
  { titulo: 'El diario de Ana Frank',       autor: 'Ana Frank',               isbn: '978-8497593793', categoria: 'Biografía',        cantidad: 5, disponible: true,  descripcion: 'El diario personal de una niña judía que se escondió con su familia durante la Segunda Guerra Mundial.' },
  { titulo: 'Yo soy Malala',               autor: 'Malala Yousafzai',        isbn: '978-8408126294', categoria: 'Biografía',        cantidad: 3, disponible: true,  descripcion: 'La historia de la joven paquistaní que desafió a los talibanes para defender el derecho a la educación.' },
  { titulo: 'Steve Jobs',                   autor: 'Walter Isaacson',         isbn: '978-8499921921', categoria: 'Biografía',        cantidad: 3, disponible: false, descripcion: 'Biografía autorizada del cofundador de Apple, basada en más de cuarenta entrevistas.' },
  { titulo: 'El largo camino hacia la libertad', autor: 'Nelson Mandela',     isbn: '978-8408053767', categoria: 'Biografía',        cantidad: 2, disponible: true,  descripcion: 'La autobiografía del líder sudafricano que luchó contra el apartheid y se convirtió en presidente.' },
  { titulo: 'Una breve historia del tiempo', autor: 'Stephen Hawking',        isbn: '978-8408163817', categoria: 'Ciencia',          cantidad: 3, disponible: true,  descripcion: 'El cosmólogo explica los grandes misterios del universo de forma accesible para el público general.' },

  // ── FILOSOFÍA ───────────────────────────────────────────────────
  { titulo: 'El principito',                autor: 'Antoine de Saint-Exupéry',isbn: '978-8498381498', categoria: 'Filosofía',        cantidad: 5, disponible: true,  descripcion: 'Un aviador conoce a un pequeño príncipe de otro planeta que le enseña sobre la vida y el amor.' },
  { titulo: 'El profeta',                   autor: 'Khalil Gibran',           isbn: '978-8497596602', categoria: 'Filosofía',        cantidad: 3, disponible: true,  descripcion: 'Un poeta a punto de partir reflexiona sobre el amor, el trabajo, el dolor y la libertad.' },
  { titulo: 'Así habló Zaratustra',         autor: 'Friedrich Nietzsche',     isbn: '978-8437604183', categoria: 'Filosofía',        cantidad: 2, disponible: true,  descripcion: 'El filósofo propone el concepto del Superhombre y critica la moral tradicional.' },
  { titulo: 'El arte de amar',              autor: 'Erich Fromm',             isbn: '978-8449321498', categoria: 'Filosofía',        cantidad: 3, disponible: true,  descripcion: 'El amor como un arte que requiere conocimiento y esfuerzo para dominarlo plenamente.' },
  { titulo: 'La república',                 autor: 'Platón',                  isbn: '978-8420643946', categoria: 'Filosofía',        cantidad: 2, disponible: true,  descripcion: 'Diálogo filosófico sobre la justicia, la sociedad ideal y el papel del filósofo en el gobierno.' },
  { titulo: 'Meditaciones',                 autor: 'Marco Aurelio',           isbn: '978-8420643953', categoria: 'Filosofía',        cantidad: 2, disponible: true,  descripcion: 'Reflexiones personales del emperador romano sobre el estoicismo y la vida virtuosa.' },

  // ── AUTOAYUDA ───────────────────────────────────────────────────
  { titulo: 'El hombre en busca de sentido', autor: 'Viktor Frankl',          isbn: '978-8425432026', categoria: 'Autoayuda',        cantidad: 4, disponible: true,  descripcion: 'Un psiquiatra sobreviviente del Holocausto describe cómo encontrar sentido incluso en el sufrimiento.' },
  { titulo: 'Los cuatro acuerdos',          autor: 'Miguel Ruiz',             isbn: '978-8497774017', categoria: 'Autoayuda',        cantidad: 4, disponible: true,  descripcion: 'Cuatro principios basados en la sabiduría tolteca para lograr la libertad personal.' },
  { titulo: 'El poder del ahora',           autor: 'Eckhart Tolle',           isbn: '978-8484452393', categoria: 'Autoayuda',        cantidad: 3, disponible: false, descripcion: 'Una guía para la iluminación espiritual a través de vivir plenamente en el momento presente.' },
  { titulo: 'Piense y hágase rico',         autor: 'Napoleon Hill',           isbn: '978-8497993388', categoria: 'Autoayuda',        cantidad: 3, disponible: true,  descripcion: 'Principios de éxito derivados del estudio de los hombres más ricos de la historia.' },
  { titulo: 'Hábitos atómicos',             autor: 'James Clear',             isbn: '978-8418118227', categoria: 'Autoayuda',        cantidad: 4, disponible: true,  descripcion: 'Cómo los pequeños cambios de comportamiento generan resultados extraordinarios a largo plazo.' },
  { titulo: 'La semana laboral de 4 horas', autor: 'Timothy Ferriss',         isbn: '978-8408085577', categoria: 'Autoayuda',        cantidad: 2, disponible: true,  descripcion: 'Estrategias para escapar de la trampa del trabajo de 9 a 5 y diseñar un estilo de vida libre.' },

  // ── ROMANCE ─────────────────────────────────────────────────────
  { titulo: 'Orgullo y prejuicio',          autor: 'Jane Austen',             isbn: '978-8497593809', categoria: 'Romance',          cantidad: 4, disponible: true,  descripcion: 'Elizabeth Bennet navega el amor y las normas sociales de la Inglaterra del siglo XIX.' },
  { titulo: 'Sentido y sensibilidad',       autor: 'Jane Austen',             isbn: '978-8497593816', categoria: 'Romance',          cantidad: 3, disponible: true,  descripcion: 'Dos hermanas de personalidades opuestas buscan el amor en la sociedad inglesa de su época.' },
  { titulo: 'Cumbres borrascosas',          autor: 'Emily Brontë',            isbn: '978-8497593823', categoria: 'Romance',          cantidad: 3, disponible: false, descripcion: 'Una historia de amor apasionado y venganza en los páramos del norte de Inglaterra.' },
  { titulo: 'Lo que el viento se llevó',    autor: 'Margaret Mitchell',       isbn: '978-8408031611', categoria: 'Romance',          cantidad: 3, disponible: true,  descripcion: "La vida de Scarlett O'Hara durante la Guerra Civil americana y su complicada relación con Rhett Butler." },
  { titulo: 'Jane Eyre',                    autor: 'Charlotte Brontë',        isbn: '978-8497593830', categoria: 'Romance',          cantidad: 3, disponible: true,  descripcion: 'Una institutriz de carácter fuerte se enamora de su misterioso empleador en una mansión oscura.' },
  { titulo: 'Bajo la misma estrella',       autor: 'John Green',              isbn: '978-8415594352', categoria: 'Romance',          cantidad: 4, disponible: true,  descripcion: 'Dos jóvenes con cáncer se enamoran y emprenden un viaje para conocer a su escritor favorito.' },
  { titulo: 'Me before you',                autor: 'Jojo Moyes',              isbn: '978-0143124542', categoria: 'Romance',          cantidad: 3, disponible: true,  descripcion: 'Una joven se convierte en cuidadora de un hombre paralítico y entre ellos surge un amor transformador.' },

  // ── TERROR ──────────────────────────────────────────────────────
  { titulo: 'Drácula',                      autor: 'Bram Stoker',             isbn: '978-8497596619', categoria: 'Terror',           cantidad: 3, disponible: true,  descripcion: 'El abogado Jonathan Harker viaja a Transilvania y descubre los oscuros secretos del Conde Drácula.' },
  { titulo: 'Frankenstein',                 autor: 'Mary Shelley',            isbn: '978-8497596626', categoria: 'Terror',           cantidad: 3, disponible: true,  descripcion: 'Un científico crea vida a partir de partes de cadáveres, con consecuencias devastadoras.' },
  { titulo: 'El resplandor',                autor: 'Stephen King',            isbn: '978-8401337680', categoria: 'Terror',           cantidad: 4, disponible: false, descripcion: 'Una familia queda aislada en un hotel encantado durante el invierno, y el padre pierde la cordura.' },
  { titulo: 'It',                           autor: 'Stephen King',            isbn: '978-8401337697', categoria: 'Terror',           cantidad: 3, disponible: true,  descripcion: 'Un grupo de amigos en un pequeño pueblo de Maine enfrenta a una entidad maligna que se disfraza de payaso.' },
  { titulo: 'El llamado de Cthulhu',        autor: 'H.P. Lovecraft',          isbn: '978-8497596633', categoria: 'Terror',           cantidad: 2, disponible: true,  descripcion: 'Una serie de relatos revelan la existencia de antiguas deidades cósmicas que amenazan la humanidad.' },
  { titulo: 'Misery',                       autor: 'Stephen King',            isbn: '978-8401337703', categoria: 'Terror',           cantidad: 2, disponible: true,  descripcion: 'Un escritor queda atrapado en casa de su fan más obsesiva tras un accidente de tráfico.' },

  // ── CIENCIA ─────────────────────────────────────────────────────
  { titulo: 'El gen egoísta',               autor: 'Richard Dawkins',         isbn: '978-8408047322', categoria: 'Ciencia',          cantidad: 2, disponible: true,  descripcion: 'Propone que la evolución opera a nivel del gen, no del individuo ni de la especie.' },
  { titulo: 'El origen de las especies',    autor: 'Charles Darwin',          isbn: '978-8420643908', categoria: 'Ciencia',          cantidad: 2, disponible: true,  descripcion: 'La obra que presentó la teoría de la evolución por selección natural al mundo.' },
  { titulo: 'Cosmos',                       autor: 'Carl Sagan',              isbn: '978-8408007944', categoria: 'Ciencia',          cantidad: 3, disponible: true,  descripcion: 'Un recorrido por el universo que explora la historia de la astronomía y el lugar del humano en el cosmos.' },
  { titulo: 'El mundo y sus demonios',      autor: 'Carl Sagan',              isbn: '978-8408007951', categoria: 'Ciencia',          cantidad: 2, disponible: true,  descripcion: 'Una defensa del pensamiento científico como herramienta contra la superstición y la pseudociencia.' },
  { titulo: 'Física de lo imposible',       autor: 'Michio Kaku',             isbn: '978-8408085553', categoria: 'Ciencia',          cantidad: 2, disponible: false, descripcion: 'Analiza tecnologías de ciencia ficción y explica cuáles podrían hacerse realidad y cuándo.' },
  { titulo: 'Breves respuestas a las grandes preguntas', autor: 'Stephen Hawking', isbn: '978-8408200659', categoria: 'Ciencia',   cantidad: 3, disponible: true,  descripcion: 'El último libro de Hawking responde preguntas fundamentales sobre el universo, la vida y el futuro.' },

  // ── TECNOLOGÍA ──────────────────────────────────────────────────
  { titulo: 'Inteligencia artificial',      autor: 'Stuart Russell',          isbn: '978-0134610993', categoria: 'Tecnología',       cantidad: 2, disponible: true,  descripcion: 'El libro de texto estándar sobre inteligencia artificial, sus algoritmos y sus aplicaciones.' },
  { titulo: 'Clean Code',                   autor: 'Robert C. Martin',        isbn: '978-0132350884', categoria: 'Tecnología',       cantidad: 3, disponible: true,  descripcion: 'Principios y prácticas para escribir código limpio, legible y mantenible.' },
  { titulo: 'El proyecto fénix',            autor: 'Gene Kim',                isbn: '978-1942788294', categoria: 'Tecnología',       cantidad: 2, disponible: true,  descripcion: 'Una novela sobre DevOps y cómo transformar una empresa de TI en crisis.' },
  { titulo: 'The Pragmatic Programmer',     autor: 'David Thomas',            isbn: '978-0135957059', categoria: 'Tecnología',       cantidad: 2, disponible: true,  descripcion: 'Consejos prácticos para convertirse en un programador más efectivo y profesional.' },

  // ── ECONOMÍA Y NEGOCIOS ─────────────────────────────────────────
  { titulo: 'El capital',                   autor: 'Karl Marx',               isbn: '978-8430604661', categoria: 'Economía',         cantidad: 2, disponible: true,  descripcion: 'Análisis crítico del sistema capitalista, el trabajo y la acumulación de capital.' },
  { titulo: 'La riqueza de las naciones',   autor: 'Adam Smith',              isbn: '978-8420643915', categoria: 'Economía',         cantidad: 2, disponible: true,  descripcion: 'Fundamento del pensamiento económico moderno, propone la teoría del libre mercado.' },
  { titulo: 'Pensar rápido, pensar despacio', autor: 'Daniel Kahneman',       isbn: '978-8483068618', categoria: 'Psicología',       cantidad: 3, disponible: true,  descripcion: 'Explora los dos sistemas de pensamiento humano: el intuitivo y el racional.' },
  { titulo: 'El inversor inteligente',      autor: 'Benjamin Graham',         isbn: '978-8423424801', categoria: 'Economía',         cantidad: 2, disponible: false, descripcion: 'La biblia del value investing, con consejos atemporales para invertir con inteligencia.' },
  { titulo: 'De cero a uno',                autor: 'Peter Thiel',             isbn: '978-8498753196', categoria: 'Negocios',         cantidad: 3, disponible: true,  descripcion: 'Reflexiones sobre cómo construir empresas que creen verdadero valor y cambien el mundo.' },
  { titulo: 'El arte de la guerra',         autor: 'Sun Tzu',                 isbn: '978-8497598828', categoria: 'Negocios',         cantidad: 3, disponible: true,  descripcion: 'Antiguo tratado militar chino con lecciones aplicables a la estrategia de negocios moderna.' },

  // ── PSICOLOGÍA ──────────────────────────────────────────────────
  { titulo: 'El inconsciente',              autor: 'Sigmund Freud',           isbn: '978-8420643922', categoria: 'Psicología',       cantidad: 2, disponible: true,  descripcion: 'Freud explora los procesos mentales inconscientes y su influencia en el comportamiento humano.' },
  { titulo: 'Tipos psicológicos',           autor: 'Carl Jung',               isbn: '978-8420643939', categoria: 'Psicología',       cantidad: 2, disponible: true,  descripcion: 'Clasificación de los tipos de personalidad humana según la psicología analítica de Jung.' },
  { titulo: 'Influencia: La psicología de la persuasión', autor: 'Robert Cialdini', isbn: '978-8408124405', categoria: 'Psicología', cantidad: 3, disponible: true, descripcion: 'Los seis principios universales de influencia y cómo se aplican en la vida cotidiana.' },
  { titulo: 'El cerebro del niño',          autor: 'Daniel J. Siegel',        isbn: '978-8425349027', categoria: 'Psicología',       cantidad: 2, disponible: true,  descripcion: 'Estrategias para nutrir la mente de los niños y fomentar su salud emocional.' },

  // ── POESÍA ──────────────────────────────────────────────────────
  { titulo: 'Veinte poemas de amor y una canción desesperada', autor: 'Pablo Neruda', isbn: '978-8437604589', categoria: 'Poesía', cantidad: 4, disponible: true, descripcion: 'Una de las obras poéticas más vendidas de todos los tiempos, sobre el amor y la pérdida.' },
  { titulo: 'Residencia en la tierra',      autor: 'Pablo Neruda',            isbn: '978-8437604596', categoria: 'Poesía',           cantidad: 2, disponible: true,  descripcion: 'Poemas herméticos y surrealistas que reflejan la soledad y el caos interior del poeta.' },
  { titulo: 'Poeta en Nueva York',          autor: 'Federico García Lorca',   isbn: '978-8437604603', categoria: 'Poesía',           cantidad: 2, disponible: false, descripcion: 'Visión surrealista y angustiante de la ciudad de Nueva York escrita durante su estancia en Columbia.' },
  { titulo: 'Campos de Castilla',           autor: 'Antonio Machado',         isbn: '978-8437604610', categoria: 'Poesía',           cantidad: 2, disponible: true,  descripcion: 'Poemas que retratan el paisaje castellano y reflexionan sobre España y el paso del tiempo.' },

  // ── JUVENIL ─────────────────────────────────────────────────────
  { titulo: 'Matar a un ruiseñor',          autor: 'Harper Lee',              isbn: '978-0061935466', categoria: 'Juvenil',          cantidad: 4, disponible: true,  descripcion: 'Un abogado sureño defiende a un hombre negro acusado injustamente, visto por los ojos de su hija.' },
  { titulo: 'El guardián entre el centeno', autor: 'J.D. Salinger',           isbn: '978-8420633152', categoria: 'Juvenil',          cantidad: 3, disponible: true,  descripcion: 'La rebelde historia de Holden Caulfield, un adolescente expulsado de su colegio en los años 50.' },
  { titulo: 'Momo',                         autor: 'Michael Ende',            isbn: '978-8420432083', categoria: 'Juvenil',          cantidad: 3, disponible: true,  descripcion: 'Una niña llamada Momo lucha contra los hombres grises que roban el tiempo a las personas.' },
  { titulo: 'La historia interminable',     autor: 'Michael Ende',            isbn: '978-8420432090', categoria: 'Juvenil',          cantidad: 3, disponible: false, descripcion: 'Un niño solitario descubre un libro mágico que lo transporta al mundo de Fantasía.' },
  { titulo: 'El alquimista',               autor: 'Paulo Coelho',            isbn: '978-8408052166', categoria: 'Juvenil',          cantidad: 5, disponible: true,  descripcion: 'Un pastor andaluz viaja por el mundo en busca de un tesoro y descubre el camino hacia su destino personal.' },
  { titulo: 'Tuck Everlasting',             autor: 'Natalie Babbitt',         isbn: '978-0312369811', categoria: 'Juvenil',          cantidad: 2, disponible: true,  descripcion: 'Una niña descubre a una familia que bebió agua de un manantial que les otorgó la inmortalidad.' },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Conectado a MongoDB');

    await Book.deleteMany({});
    console.log('🗑️  Libros anteriores eliminados');

    // Verificar ISBNs duplicados antes de insertar
    const isbns = libros.map(b => b.isbn);
    const duplicados = isbns.filter((isbn, i) => isbns.indexOf(isbn) !== i);
    if (duplicados.length > 0) {
      console.error('❌ ISBNs duplicados encontrados:', duplicados);
      process.exit(1);
    }

    await Book.insertMany(libros);
    console.log(`📚 ${libros.length} libros insertados exitosamente`);

    // Resumen por categoría
    const resumen = libros.reduce((acc, libro) => {
      acc[libro.categoria] = (acc[libro.categoria] || 0) + 1;
      return acc;
    }, {});
    console.log('\n📊 Resumen por categoría:');
    Object.entries(resumen).sort((a,b) => b[1]-a[1]).forEach(([cat, n]) => {
      console.log(`   ${cat}: ${n} libros`);
    });

    await mongoose.disconnect();
    console.log('\n🔌 Desconectado de MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error en seed:', error.message);
    process.exit(1);
  }
};

seedDB();