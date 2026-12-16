
const mensajes = [
    {
        tipo: "normal",
        fecha: null,
        titulo: "No sé que me hiciste 💙",
        texto: "Pero muchas veces pienso en lo linda que eres, en lo increíble y maravilloso de tí, me dejaste loco por tí y me encanta jaja."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Por si no te lo había dicho...",
        texto: "Me hace muy muy feliz tenerte en mi vida. Incluso en los días aburridos, de alguna manera haces que todo se sienta increíble y perfecto."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Te amoo 👀",
        texto: "Y quiero que sepas que todo de tí me encanta, aunque sea algo muy raro, para mí es increíble y hermoso."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Xd te amo rarita",
        texto: "A veces si pieno en lo extraño que sería hacerlo contigo, porque no veremos nada con lujuria, a mí al menos me daría risa no sé por qué jajajajaja."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "El raro soy yo",
        texto: "Me hiciste ver cosas de maneras distintas, tú me hiciste sentir cosas que jamás había sentido y hasta me hiciste ser migajero jajaja."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "💙💙💙",
        texto: "Eres perfecta porque eres imperfecta."
    },

{
        tipo: "normal",
        fecha: null,
        titulo: "Amo la Geometría",
        texto: "Bájate la tangente que ando bien trigonométrico, y te voy a meter la hipotenusa por el cateto opuesto hasta dejarte bien adyacente."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Amo que seas así",
        texto: "Toda cachetoncita y tierna, con tu naris hecha por dioses y tus labios tan lindos, me encantas amoor."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "TE AMO",
        texto: "Te amoooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Por si no te has dado cuenta",
        texto: "Siempre estoy pendiente de tí, tal vez no nos veamos en persona, pero si me preocupo por tí, piendo en tí y esa es una de las razones por las que te escribo mucho mientras desapareces jeje, te amo mucho amoo."
    },

{
        tipo: "normal",
        fecha: null,
        titulo: "Juguemos jeje",
        texto: "Me encanta jugar Roblox o Clash contigo, aunque jamás ganes en clash xd, pero me encanta y sé que puedes mejorar mucho mi amoor."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Eres increíble Gabyyyyyyyy",
        texto: "Estoy muyyy orgulloso de la increíble persona que eres, eres mi inspiración y motivación de cada día, te amooooo."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Eres muy única",
        texto: "No hay nadie pero enserio, NADIE, que me haga sentir lo que siento por tí, es un Amor muy muy especial y diferente, es único como tú."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Xd",
        texto: "No sé que me hiciste, porque estoy loco por tí, eres tú y tus hermosos cachetes y tu narisita tan lindaaaaaaaaaaaaaaaaaaaaaaaaa."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "No puedo esperar",
        texto: "A verte en persona, ver lo chiquita y tierna que eres, lo preciosa y enojona, lo complicada y calenturienta muy de vez en cuando jajaja, te amo cachetona."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Tan increíble como raro",
        texto: "Ni siquiera nos hemos visto en persona y ya me diste el susto de mi vida xd, te amooooooooo."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Te extrañooooooooooooooooooooooo",
        texto: "Si estás leyendo esto es porque estamos dormidos y seguramente esto soñando contigo y me desperté extrañándote amoor."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Te ver bien",
        texto: "No sé por qué a veces dices que te ves mal y que no eres linda y ajá, la verdad si eres bastante hermosa, estás preciosa y tierna Gabyyyyy."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Amo tu nombre",
        texto: "Me dí cuenta de que si borro la B de Gaby literl es Gay xd."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Por si lo pensaste",
        texto: "Es infinitamente más probable que me vuelva un Super Saiyajin a que te sea infiel."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Eres muy especial para mí",
        texto: "Por lo que pasó hace días, me dí cuenta de que me da Terror perderte, lloré y me sentí tan mal, me alegro de que todo esté bien ahora, enserio te has vuelto la persona más importante de mi vida y jamás de los jamases te cambiaría xd."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Rarita hermosa",
        texto: "Eres rara, hermosa y rara, algo complicada también, pero me encantas así jajaja, me enamoré de tantas cosas y una de esas es lo extraña que eres, te amooooo."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Te quiero abrazar",
        texto: "A veces pienso que abrazarte sería lindo y complicado como tú xd, por nuestra altura sería diferente pero ya pensé en cómo abrazarte y que mi altura no moleste jajaja."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Te quiero besar",
        texto: "Siempre pienso en que tus labios sabrán a chocolate, aunque no sé realmente, pero tocará probar y darte unos 1000000000000000 besos para confirmarlo."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Me costó hacer esto",
        texto: "No lo digo por los mensajes de amor xd, esos salen de mi corazón, lo digo por la página, me esforcé demasiado y me pasé en algunas cosas jaja pero ahora es lindo, te gusta y es una forma de hablar contigo si estar ahí."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Te lo tengo que confesar",
        texto: "Estás en el mejor lugar de mi corazón, ni mi mascota llega a ese punto, estás justo a la par, o un poco encima, de mi hermano menor, TE amoooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "No sé que pensar de esto",
        texto: "La verdad no sé por qué un tiempo pasamos de enviar ropa para tí, a mandarnos puras lencerias xd, no es que sea malo pues porque no somos locos calenturientos, solo es raro jajajajaja, me encantas Gabyyyyyyyyy."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Por qué el 💙??????????",
        texto: "El 💙 es porque me encanta el azul a un nivel donde ni siquiera yo comprendo ¿por qué? es algo que desde siempre tengo jajaja, siempre me encantó el azul en niveles exagerados, y si existe algo que signifique Te amo y que además de eso tenga algo especial y único para mí, obvio lo usaré xd, por eso te mando el 💙 en lugar de uno normal, es mucho MUCHO más especial y demuestra el amor que siento por tí."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Easter-Egg",
        texto: "Sabías que cuando llegaste tú habían otras chicas que te hacían competencia???? jajaja, yo les gustaba y a mí no, porque a pesar de que me mandaba a la mrd, yo había visto algo muy MUY especial y hermoso en una chica toda seca, cortante y complicada. Al final eres mi novia y nunca me voy a arrepentir de mi decisión, eres perfecta Gabyyyyyyyyyy."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Tú eres...",
        texto: "Maravillosa, increíble, fantástica, perfecta, ideal, rara, complicada, algo enojona xd, hermosa, preciosa, linda, cachetona, tierna, adorable, guapa, extraña, inigualable, interesante, lo mejor de lo mejor, 1000000000000000000000000000/10 xd, top global, algo misteriosa, seca, poquito celosa xd, inteligente, brillante, genial xd, dormilona, tranquila, relajada, seria a veces jaja, Tú, crítica, piernona, qlona xd, analizadora. Pero al final me encantas tal y como eres Gabyyy y si no escribí más es porque no me dejaba la página jajajaja."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "No sé por qué pasa pero...",
        texto: "Me encanta que contigo puedo hablar de lo que sea, literal hemos hablado de cómo vamos a hacerlo xd o de qué lencerias usarías o nada más de ropa linda para tí, hemos hablado de nosotros, de nuestra vida y pues historia xd, de nuestros futuros hijos y de muchas más cosas, me encantas por muchas cosas amoor y ésta es una de las millones de cosas."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Un número no puede representarlo",
        texto: "Hay un número llamado Googolplex, 10 elevado a la 10 elevado a la 100, qué si escribieramos sus 0 en las páginas de un libro con 400 páginas más o menos, necesitaríamos 10 elevado a la 94 libros, y, según Wikipedia xd, la masa de todos esos libros necesarios para escribir un googolplex sería mucho mayor que la masa del universo observable por un factor aproximado de 5 por 10 elevado a 40. Pero ni siquiera eso se compara con el número de cosas que me gustan de tí amoor, Te amooooooooo Gabyyyyyyyyyy."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Más que las cosas que me gustan de tí",
        texto: "Mi amor por tí no cabría en un multiverso entero, mi amor por tí es tan perfecto que ocupa talvez menos que la Longitud del Planck, y es tan inmenso que no habría espacio sufieciente en la realidad para representar todo ese amor, así qué te amoooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "A veces me bloqueo xd",
        texto: "Pues como ya te habrás dado cuenta, hay MUCHOS mensajes jajaja y es porque aparte de que mereces todo esto y más, hay tantas cosas que quiero decirte, perdón si a veces son largos los mensajes xd, pero es porque quiero que sepas lo mucho que te amo y amaré cachetona."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Suma",
        texto: "1+1=3."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "31 Minutos y tú",
        texto: "Una de las muchas cosas que quiero que veamos juntos es 31 Minutos, porque es algo muy especial que quisiera compartir contigo y me encantaría que vieras algunas cosas que me recuerdan a tí jeje."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Es una gran coincidencia",
        texto: "Que literalmente seas todo lo que mis padres esperarían de la persona que es mi pareja y aún así ser lo que yo considero perfecto, y pues aunque hay cosas que ellos no saben xd, eres lo que más amo, adoro y aprecio de mi vida."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Te adoro",
        texto: "Es complicado la verdad, pero eres tú xd, te adoroooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Mi parte favorita del día",
        texto: "Siempre, mi parte davorita del día resulta siendo cuando hablo contigo, talvez a veces no hablemos mucho, pero siempre me recuerdas lo afortunado que soy de tener a alguien tan increíble como tú en mi vida, te adoro Gabyyyyyyy."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Me encantas y ya jeje",
        texto: "Casi siempre te doy una explicación super larga e incompleta del por qué me gustas, hay demasiadas cosas de tí que me encantan, pero, de la nada a veces solo pienso Que maravillosa es ella jeje la amo, y hasta eso me encanta de tíiiiiiiiiiiiiiiii."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Estaré loco toda mi vida po tí xd",
        texto: "Antes había veces en las que literalmente no pensaba nada o no tenía nada que pensar, y ahora que estás tú no puedo parar de pensarte, ocupas el 99.9% de mi mente, mi alma y mi corazón, el 0.01% lo uso para vivir jajaja."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Me gusta que me gustes xd",
        texto: "Aunque suena raro, enserio me encanta que me gustes tantooooo, me encantas amoor, me encantas demasiado más de lo que crees, me encanta estar contigo y saber que vivo con alguien tan maravillosa y hermosa y perfecta en mi vida como tú, eres lo mejooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooor."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Fué suerte o quizá el destino",
        texto: "Pero estoy muy agradecido con Dios, porque de las millones de personas que existen en el mundo, de las millones de persona que pude haber conocido, te conocí a tí y cambiaste mi vida para bien, aunque haya sido raro el conocernos o muy improbable, estoy muy feliz de haberte conocido amoor, te amooooooooooo Gabyyyyyyyyyyyyyyyy."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "A veces te imagino amoor",
        texto: "Muchas veces imagino como sería tenerte aquí a mi lado, o nada más calculo la diferencia de altura jajaja, o te imagino con alguna prenda linda, un vestido o una lenceria si estoy rarito jajajaja, pero siempre y enserio siempre, me encantas, me ENCANTAS DEMASIADO CACHETONA."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Pensar en tí es lo mejor",
        texto: "Bueno... por ahora jeje, porque luego estaré a tu lado besándote jejeje; pero aparte de que mi mente usa su 99.9% de su capacidad para pensarte, no necesito gastar energía jaja, así que es doblemente increíble y hermoso pensar en tí, en lo cachetona y tiernaaaaaaaa que estás, en cuanto te amoooooo y en lo preciosa que ereeeeeeeeeeeeeeees."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Al final si tengo una debilidad",
        texto: "Y obviamente eres tú, mi única debilidad es una cachetona tierna y preciosa que se llama Gabriela Catalina, y aunque me super encanta Catalina xd, no te gusta ese nombre, mala, te puedo llamar Catalina????????????????? jeje."
    },
    
    {
        tipo: "normal",
        fecha: null,
        titulo: "Me vuelves adicto y me encanta xd",
        texto: "Soy adicto a tí, a tu amor y a lo que me haces sentir, es hermoso, es inceíble, me hace sentir muy muy muy bien amoor, eres lo mejoooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooor."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Nunca me canso de tí",
        texto: "No importa si estamos hablando sobre qué marca es tu licuadora o sobre un sabor de helado, a mí me encanta conocerte, me encanta saber más de tí, me encantas tú y eso jamás cambiará."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Me gustas demasiado",
        texto: "Aunque esté pensando en algo más, siempre estoy pensando en tí indirectamente, eres muy especial para mí y enserio pienso bastante en tí jeje, eres perfecta amoor, eres tan lindaaaaaaaaaaaaaaaaaaaaaaa y cachetonaaaaaaaaaaaaaaaaaaa, me encanta como eres, me encanta tu alma literalmentee."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Qué hermoso sentir lo que siento",
        texto: "Yo sé que algún día encontraré como explicarte o hacer que sientas lo que yo siento, pero mientras, es el sentimiento más hermoso que he sentido en mi vida, es placentero xd, es perfecto, es calma pura y felicidad máxima, que increíble eres amoor, te adorooooooooooooooooooooooooooooooo."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Xd ya hay efectos secundarios",
        texto: "Ahora cada vez que me escribes o que veo un mensaje en ig, pienso en tí y sonrío jeje, eres perfectaaaaaaaaaaaaaaaaa."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Eres mi persona favorita",
        texto: "Ni con Spiderman o Iron man me pasa lo que me pasa contigo, a veces estoy haciendo limpieza o jugando y de la nada pienso en tí, me encanta esoooooooo."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Cuando me escribes",
        texto: "Normalmente soy alguien multitareas xd, y siempre dejo un espacio en la pantalla para ver si me llega un mensaje tuyo, cada que aparece que alguien me escribió me alegro porque pienso que eres tú, y si no, me pongo a extrañarte maaaaas."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Escribo esto mientras hablamos",
        texto: "Y eres bien seca jajajaja, me encanta pero tampoco te pongas muy seca amoor, xd te amo cachetona."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "¿¿¿Qué estarás haciendo???",
        texto: "Muchas veces me pregunto eso en un momento random del día, me gusta imaginar como sería vivir juntos también, aunque no sé qué haríamos si nos bañamos juntos jajajajajaja, siento que me voy a poner rarito y vamos a terminar haciendolo, o solo nos bañamos y ya xd."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Tú eres mi pensamiento intrusivo",
        texto: "A veces estoy programando y de la nada me dan ganas de ver tus fotos o mandarte algún reel o algo xd, siempre pasa cuando estoy concentrado en algo muy importante o cuando juego."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Canciones lindas",
        texto: "A mí me gusta escuchar casi de todo jajaja, pero me gusta probar géneros nuevos y raros o solo escuchar una nueva canción, muchas de esas me recuerdan a tí, por eso las pongo en la playlist de la página jeje."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Me haces equivocarme jajaja",
        texto: "Yo escribo muy exacto aunque esté usando la compu, pero cuando estoy hablando contigo, me gana la emoción y la felicidad así que escribo rápido y normalmente me equivoco y escribo mal xd."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Te quieroo veeeeer yaaaaa",
        texto: "En serio que ganas tengo de verte en persona por fin, en besarte y demostrarte que sí sabes a chocolate jeje, tengo ganas de abrazarte, de acariciarte y besar toda tu carita hermosaaaaaaaaa, quiero estar contigo yaaa."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Quiero cocinarte cosas ricas",
        texto: "Siempre imagino cómo sería cocinarte a tí, me llena de felicidad saber que algún día te cocinaré todas las cosas ricas que sé hacer y las quiero aprender a hacer."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Si tienes muchas cosas que hacer",
        texto: "Descansa un rato, no tienes que hacer todo ahora, también debes de cuidarte y no sobecargarte, sé que eres responsable y muy inteligente, pero trata de no sobrecargarte."
    },

    {
        tipo: "especial",
        fecha: 2026-11-28,
        titulo: "Tu graduación",
        texto: "Muchas felicidades mi cielo, xd espero estar en lo correcto con la fecha; FELICIDADES POR TU GRADUACIÓN Gabyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy, espero que haya sido un día muy lindo y especial en tu vida, recuerda que aún faltan muchos más y que debes de seguir esforzandote para ser una mujer aún más increíble de lo que ya eres, te amo Gabriela, te amo Catalina y nunca olvides que tienes a un loco de amor que siempre te apoyará esperando por vivir su vida junto a tí, te amo mucho amoor."
    },
    {
        tipo: "normal",
        fecha: null,
        titulo: "Te quiero veeeeeeer amoooor",
        texto: "Gabyyyyyy cuándo me vas a mandar una fototta??? xd no estoy calenturiento y no es porque nada más y ya, osea que quiero verte xd, no lo tomes a mal aunque pues sí suena raro jajajajajajaja, pero la cosa es que quiero saber como eres, no importa si estás gordita o no, si estás morena o yo que sé, te amo chichona xdxd."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Te amoooo todita",
        texto: "Te amo Gabyyyyy y ya no sé como expresarlo más jajajajajjajaa, te amo aunque capaz si seas gordita, te amo aunque capaz tengas problemas psicológicos por tu padre, te amo aunque seas mala xd, te amo con todo lo que implica amarte a tí, me enamoré de todo tu ser, aunque tú digas que no eres perfecta, para mí lo eres y mucho, te amooo."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Me mandas más fotos tuyas porfis???????????",
        texto: "Tengo aproximadamente 2 TB y 217 GB que podrías llenar con fotos tuyas jejeje, vuélveme más adicto a tí, no importa eso jejeje, quiero más de tí Gabyyyyyyyyyyyyyy, quiero verteeeeee morenita hermosaaaaaaaa."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Tu forma de verte",
        texto: "A veces pienso que tú misma te ves imperfecta, no sé por qué, pero pues yo sé que eres hermosa, preciosa, lindísima y tú a veces dices que no, pues estás mal xd jeje porque tú eres una mujer HERMOSA eres perfecta, universalmente única y super preciosa, jamás digas que no eres linda, eres mucho más preciosa de lo que crees."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Tu excel",
        texto: "Al principio solo pensaba en eso como una idea y ya xd, pero luego creí que sería algo muy lindo para tí así que comencé a hacerlo, tarda mucho más de lo que creí jajajaja y disculpa por eso, lo hago bastante extenso y es más tardado y complicado, y disculpa también por tomarlo como idea secundaria mientras hago tu página, pero eres mala jajaja siempre me arruinas las sorpresas xd te amoooooooooooooooooooooooooooooooooooooooooooooooooooooo."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Lo mandona que a veces eres",
        texto: "Xd me encantaaaaaaaaaaaaaaas y disculpa que a veces no te haga caso xd o sí pero en un rato noouu, me gusta hablar contigo y ya es pura costumbre escribirte muchas cosas lindaaaaas o mostrarte cosas o mandarte reels xdxd, te amoooooooooooooooooooooooooooooooooo mandona, te amo mi reina hermosa."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Metirosa mentirosita",
        texto: "Estoy muy seguro de que lo que tienes de gordita es mínimo y ni se nota capaz, tremenda cintura tienes, supongo que no me contaste la verdad por si te quería por tu cuerpo, pero ya sabes que NO soy así xd, me encantas porque me encantas, aunque seas complicada y enojona o caprichosa, me encantaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaas."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Mi mente funciona contigo y para tí xdxd",
        texto: "Normalmente estoy haciendo cualquier cosa y mi mente está como concentrada pero a la vez te tiene a tí en segundo plano, pienso en tí y pues xd me gusta, siempre estoy pendiente de tí, aunque no es que esté super obsesionado malo y así, solo pienso en tí y en si estarás bien o cosas así jejeje, te amooooo xd."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "NO es ser fastidioso, es interés por tí",
        texto: "A veces pienso que crees que estoy siendo fastidioso pero pues yo siento que es el interés y la importancia que te tengo, me importa saber si estás bien o qué estás haciendo, si pasa algo o solo te sientes mal; talvez tu ex no era así y por eso vez o sientes que soy fastidioso, pero no es esa mi intención mi amoor, tú sabes que no; disculpa si a veces te escribo cuando esás ocupada, es que me preocupo por tí y no de mala forma pues xd, me importas mucho mi amoor."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "No olvides esto amoor 💙",
        texto: "No importa si hoy hiciste muchas cosas, pocas cosas o si sientes que no hiciste nada importante, sigues siendo alguien increíble. No tienes que conseguir algo extraordinario todos los días para que esté orgulloso de ti, ¿¿¿¿¿¿¿¿¿¿entendido, reina hermosa?????????? xd."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Quiero saber qué piensas xd",
        texto: "A veces te pregunto cosas solo porque nada más quiero saber tu opinión jajajaja; me gusta conocer cómo piensas, qué elegirías y qué harías en diferentes situaciones. Aunque no estemos de acuerdo, siempre me interesa conocer tu punto de vista, mi amoor."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "En realidad lo que quiero es que jjejeje",
        texto: "Conocer todas esas cosas que todavía no me has contado, descubrir más de tus gustos, escuchar tus historias y saber qué cosas te hacen feliz; no quiero dejar de aprender sobre ti, porque todavía hay muchísimo de tí Gabyyyyyyyyyy que quiero conocer jeje, solo no seas tan misteriosa mi amoor xd."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Xd vas a tener que comer mucha comida",
        texto: "Cuando vengas a mi país o yo vaya al tuyo, vas a tener que comer muuuuchaaaaas cosas jejeje, quiero cocinarte tantas pero tantas cosas que no voy a tener tiempo de cocinarte todo xd, al menos los helados y el sushi sípi pero espero tengas buen apetito para todas las delicias que te voy a cocinar, también necesito tu opinión xdxdxd."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Aún debo de mejorar",
        texto: "Me superaste en Clash Royale, te diría mala jeje pero en realidad eres muy buena, tengo que practicar jejejeje y talvez ganarte, eres mi rival además de mi novia y prometida, xd y quiero estar a tú nivel también xdxdxd."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Xd amoor quiero maaaaaaaaaaaaaas",
        texto: "Mi amoor, perdón por volver a decírtelo y perdón por la tontería que dije la vez pasada, aunque tú dijiste eso jeje, pero QUIEROOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO maás fotos tuyaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaas por favor mi amoor, quiero más, sin las llamadas, es lo más cerca que tengo a estar contigo, por favooooor mi amoor te lo ruuuuuuuuuuuueeeeeeeeegoooooooooooooooooooooooo."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Amoor xd a veces tengo ganas",
        texto: "No sé, mis hormonas a mi edad son una mrd y xd de verdad investigué, a veces si quisiera tu fototta, para calmarme, Xd o yo que sé xd, a veces cuando estoy así me pongo a pensar si me mandarías una foto en tanga????? xd no sé que pensar y soy tonto cuando estoy así, pero pues ya viendo bien xd sí me da curiosidad; porque técnicamente no tiene nada de malo que te vea, soy yo xd, somos novios, está bien y más porque somos más que novios y seremos aún más, xd me da curiosidad amoor jajajajajajajaja, no sé, quiero verte xd pero tú no me dejas y pues nimodo, tú mandas mi amooooooor y respetaré tu desición, te amoooooooooooooooooooooooo."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "Xd déjame mandarte ropa",
        texto: "No sabes cuántas ganas tengo de mandarte ropaaaaaaaaaaaaaa, hay tantas cosas lindas que podrías usaaaaaar, tanta ropa que te querdaría bien mi piernona hermosa, tantos vestidos, pantalones, shorts, tops, blusas, camisones, brasieres jajajaja, tangas de hello kitty xd, algunas lencerías jeje, suéteres y muchas muchas muchas cosas más, tanto que hay y no me dejas, mala te amoooo."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },

    {
        tipo: "normal",
        fecha: null,
        titulo: "",
        texto: "."
    },
    
    {
        tipo: "normal",
        fecha: null,
        titulo: "Solo porque sí 💙",
        texto: "No necesitas hacer algo muy exagerado para que me gustes, literalmente tu existencia es perfecta y nada ni nadie logrará ser tan importante en mi vida como lo eres tú."
    }
];

export default mensajes;