// --- BASE DE DATOS: 75 DATOS CURIOSOS PARA TODO PÚBLICO ---
const facts = [
    // 25 Iniciales
    "El corazón de un colibrí puede latir hasta 1,200 veces por minuto.",
    "Las ballenas azules cantan mapas sonoros para orientarse en el océano.",
    "El sonido viaja unas cuatro veces más rápido en el agua que en el aire.",
    "Las abejas pueden reconocer rostros humanos individuales.",
    "Los plátanos son curvados porque crecen hacia el sol, desafiando la gravedad.",
    "El espacio exterior está en completo silencio porque no hay atmósfera para el sonido.",
    "Las estrellas de mar no tienen cerebro ni sangre; usan agua de mar filtrada.",
    "Los wombats son los únicos animales cuyas heces tienen forma de cubo perfecto.",
    "El Sol es un millón de veces más grande que la Tierra.",
    "Los gatos tienen 32 músculos en cada una de sus orejas.",
    "Las huellas dactilares de los koalas son casi idénticas a las humanas.",
    "El ojo del avestruz es más grande que su cerebro.",
    "Los dientes de los castores nunca dejan de crecer, por lo que necesitan roer.",
    "El agua caliente se congela más rápido que la fría bajo ciertas condiciones.",
    "Los flamencos nacen de color gris y se vuelven rosados por la comida que consumen.",
    "El pulpo tiene tres corazones y su sangre es de color azul.",
    "Las manzanas flotan porque están compuestas por un 25% de aire.",
    "Un relámpago puede alcanzar una temperatura 5 veces mayor que la superficie del Sol.",
    "El alfabeto de Hawái solo tiene 12 letras.",
    "Las vacas tienen mejores amigas y se estresan cuando las separan.",
    "Los dientes humanos son igual de fuertes que los de un tiburón blanco.",
    "La miel es el único alimento que no se echa a perder jamás.",
    "Un día en Venus es más largo que un año entero en ese mismo planeta.",
    "Los caballitos de mar eligen una pareja para toda la vida y se toman de la cola.",
    "El juego Monopoly se inventó para enseñar los peligros de los monopolios económicos.",
    
    // 50 Adicionales solicitados
    "Los delfines se llaman unos a otros por una especie de silbido único.",
    "Las jirafas no tienen cuerdas vocales y son animales sumamente silenciosos.",
    "El cerebro humano genera suficiente electricidad para encender una bombilla pequeña.",
    "El sentido del olfato de un perro es hasta 100,000 veces más potente que el humano.",
    "El árbol viviente más viejo del mundo tiene más de 4,800 años de edad.",
    "En Saturno y Júpiter la tremenda presión provoca lluvias de diamantes.",
    "El esqueleto de un cuerpo humano adulto está compuesto por 206 huesos.",
    "Los tiburones aparecieron en la Tierra antes que los dinosaurios y los árboles.",
    "Las mariposas saborean sus alimentos utilizando las terminaciones de sus patas.",
    "El agua dulce representa únicamente el 3% de toda el agua del planeta Tierra.",
    "El Monte Everest aumenta su altura aproximadamente 4 milímetros cada año.",
    "Los elefantes son los únicos mamíferos terrestres que no pueden saltar.",
    "El ojo humano es capaz de distinguir alrededor de 10 millones de colores.",
    "Los caracoles pueden tomar largas siestas continuas que duran hasta 3 años.",
    "Los osos polares tienen la piel completamente negra debajo de su pelaje translúcido.",
    "En nuestro planeta hay más árboles que estrellas en toda la Vía Láctea.",
    "Las ovejas pueden reconocer rostros y expresiones emocionales en humanos.",
    "Los cocodrilos no pueden sacar la lengua porque la tienen unida al paladar.",
    "Los pingüinos emperador son capaces de sumergirse a más de 500 metros de profundidad.",
    "Las hormigas no poseen pulmones; absorben oxígeno por poros a los costados.",
    "El queso es estadísticamente el alimento más robado de las tiendas en el mundo.",
    "El potente rugido de un león adulto puede escucharse hasta a 8 kilómetros.",
    "Los koalas duermen hasta 22 horas al día para digerir las hojas de eucalipto.",
    "La Tierra está ligeramente achatada en los polos, no es una esfera perfecta.",
    "Los caballitos de mar macho son los encargados de gestar y dar a luz a las crías.",
    "Las uñas de las manos crecen casi 4 veces más rápido que las de los pies.",
    "El desierto del Sáhara solía ser una densa y húmeda selva tropical hace miles de años.",
    "Un solo cabello humano puede soportar un peso de hasta 100 gramos.",
    "Los cuervos pueden recordar caras humanas específicas y guardar rencores por años.",
    "Los camellos tienen tres párpados para proteger sus ojos de las tormentas de arena.",
    "La Gran Muralla China no es visible desde el espacio sin usar binoculares.",
    "Los hipopótamos secretan un fluido rojizo que actúa como protector solar natural.",
    "El sentido del gusto disminuye un 30% debido a la presión al viajar en avión.",
    "Las ratas sienten cosquillas y emiten una risa ultrasónica al jugar.",
    "El cerebro de una pequeña hormiga contiene cerca de 250,000 neuronas.",
    "Las papas fritas de bolsa se inventaron por la queja de un cliente exigente.",
    "El primer ser vivo en orbitar la Tierra fue la perra Laika en 1957.",
    "Los canguros no pueden caminar hacia atrás debido al diseño de su cola y patas.",
    "La letra 'E' es la más común y utilizada en todo el idioma español.",
    "El característico olor a lluvia en suelo seco recibe el nombre de petricor.",
    "Un rayo tiene energía suficiente para preparar 100,000 tostadas de pan.",
    "El océano contiene cerca de 20 millones de toneladas de oro diluido en el agua.",
    "La lágrima humana tiene una composición diferente dependiendo de la emoción sufrida.",
    "Los cerdos no tienen la capacidad física de mirar directamente hacia el cielo.",
    "Los búhos no pueden mover sus ojos; tienen que girar toda la cabeza para mirar.",
    "El corazón de una ballena azul es del tamaño de un automóvil pequeño.",
    "Los antiguos egipcios utilizaban moldes de pan con hongos para curar infecciones.",
    "La distancia desde la Tierra a la Luna podría albergar al resto de planetas alineados.",
    "Los colibríes son las únicas aves capaces de volar hacia atrás de forma sostenida.",
    "El cuerpo humano produce alrededor de un litro de saliva cada día."
];

// Estructura para almacenar de forma independiente los datos de cada elemento
const factData = {};
let currentFactIndex = -1;

/* --- MENÚ DESPLEGABLE --- */
function toggleMenu() {
    document.getElementById("myDropdown").classList.toggle("show");
}

window.onclick = function(event) {
    if (!event.target.matches('.dropbtn')) {
        const dropdowns = document.getElementsByClassName("dropdown-content");
        for (let i = 0; i < dropdowns.length; i++) {
            const openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
}

function goHome() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToGenerator() {
    document.getElementById("generator-section").scrollIntoView({ behavior: 'smooth' });
}

/* --- MODAL ABOUT US --- */
function openAbout() { document.getElementById("aboutModal").style.display = "flex"; }
function closeAbout() { document.getElementById("aboutModal").style.display = "none"; }

/* --- GENERADOR PRINCIPAL --- */
function generateFact() {
    const bulb = document.getElementById("bulb");
    bulb.classList.remove("bulb-glow");

    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * facts.length);
    } while (newIndex === currentFactIndex && facts.length > 1);

    currentFactIndex = newIndex;

    // Inicializa la estructura de datos si es la primera vez que se visita este índice
    if (!factData[currentFactIndex]) {
        factData[currentFactIndex] = {
            likes: 0,
            dislikes: 0,
            userVote: null, // Guardará 'like', 'dislike' o null
            comments: []
        };
    }

    setTimeout(() => {
        document.getElementById("fact-text").innerText = facts[currentFactIndex];
        bulb.classList.add("bulb-glow");
        
        // Hacer visible la sección de votos y comentarios
        document.getElementById("rating-container").style.opacity = "1";
        document.getElementById("comments-container").style.display = "block";
        
        updateRatingUI();
        renderComments();
    }, 200);
}

/* --- SISTEMA DE UN SÓLO VOTO POR DATO --- */
function vote(type) {
    if (currentFactIndex === -1) return;
    const current = factData[currentFactIndex];

    // Si ya votó, no permitir más interacciones
    if (current.userVote !== null) return;

    current.userVote = type;
    if (type === 'like') {
        current.likes++;
    } else {
        current.dislikes++;
    }

    updateRatingUI();
}

function updateRatingUI() {
    const current = factData[currentFactIndex];
    const likeBtn = document.getElementById("like-btn");
    const dislikeBtn = document.getElementById("dislike-btn");

    document.getElementById("like-count").innerText = current.likes;
    document.getElementById("dislike-count").innerText = current.dislikes;

    // Limpiar clases de votación previas
    likeBtn.classList.remove("has-liked");
    dislikeBtn.classList.remove("has-disliked");
    likeBtn.disabled = false;
    dislikeBtn.disabled = false;

    // Si ya emitió su voto único, deshabilitar interacciones
    if (current.userVote !== null) {
        likeBtn.disabled = true;
        dislikeBtn.disabled = true;
        
        if (current.userVote === 'like') {
            likeBtn.classList.add("has-liked");
        } else {
            dislikeBtn.classList.add("has-disliked");
        }
    }
}

/* --- PANEL DE COMENTARIOS --- */
function renderComments() {
    const list = document.getElementById("comments-list");
    list.innerHTML = "";
    const current = factData[currentFactIndex];

    if (current.comments.length === 0) {
        list.innerHTML = `<p style="color:#aaa; font-size:0.9rem; text-align:center;">Nadie ha opinado aún. ¡Sé el primero!</p>`;
        return;
    }

    current.comments.forEach(comment => {
        const div = document.createElement("div");
        div.className = "comment-item";
        div.innerText = comment;
        list.appendChild(div);
    });
    list.scrollTop = list.scrollHeight; // Auto-scroll al final
}

function addComment() {
    const input = document.getElementById("comment-input");
    const text = input.value.trim();
    if (text === "" || currentFactIndex === -1) return;

    factData[currentFactIndex].comments.push(text);
    input.value = "";
    renderComments();
}

/* --- APORTAR PROPIO DATO --- */
function addUserFact() {
    const input = document.getElementById("user-fact-input");
    const newFact = input.value.trim();

    if (newFact === "") {
        alert("Por favor, escribe un dato curioso antes de enviarlo.");
        return;
    }

    // Agregar a la lista global en memoria
    facts.push(newFact);
    input.value = "";
    
    // Actualizar el contador del footer en tiempo real
    document.getElementById("total-facts-counter").innerText = facts.length;
    alert("¡Excelente! Tu dato curioso fue indexado con éxito a la colección.");
}