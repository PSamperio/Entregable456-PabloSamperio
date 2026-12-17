import { Item } from "./Item.js";
import { Mission } from "./Mission.js";

export const missions = [
    new Mission(
        "Terminar con el rey Hechicero",
        "Infíltrate en la Ciudadela Negra y derrota al señor de las sombras antes de que complete el ritual oscuro.",
        40,
        80
    ),
    new Mission(
        "Conseguir 20 flechas",
        "Reúne madera de fresno y plumas de halcón, o negocia con el herrero del pueblo para reabastecer tu carcaj.",
        20,
        70
    ),
    new Mission(
        "Desenmascarar a la espia de Nvidia",
        "Intercepta las comunicaciones cifradas en el laboratorio y descubre quién está filtrando los planos de las tarjetas gráficas.",
        120,
        200
    ),
    new Mission(
        "Reconstruir el guantelete de Thanos",
        "Viaja a la forja estelar de Nidavellir y reúne las gemas dispersas para ensamblar el artefacto definitivo.",
        150,
        220
    ),
    new Mission(
        "encontrar las galletas Maria",
        "Registra la alacena de la cocina, interroga a tus compañeros de piso y recupera el paquete perdido antes de la hora de la merienda.",
        20,
        45
    )
];

export const items = [
    new Item(
        1,
        "Espadas Cruzadas del Campeón",
        "Armas",
        850,
        "Par de espadas gemelas usadas por los campeones de la arena real. Letales en manos de un guerrero hábil.",
        "imgRPG/01_espadas_cruzadas.png"
    ),
    new Item(
        2,
        "Hacha de Guerra Rúnica",
        "Armas",
        320,
        "Hacha pesada con runas ancestrales grabadas en el filo. Parte armaduras como si fueran pergamino.",
        "imgRPG/02_hacha.png"
    ),
    new Item(
        3,
        "Arco Élfico de Luna",
        "Armas",
        380,
        "Arco ligero tallado en madera de los bosques de Silvanor. Sus flechas nunca fallan bajo la luz de la luna.",
        "imgRPG/03_arco.png"
    ),
    new Item(
        4,
        "Bastón del Archimago",
        "Armas",
        520,
        "Bastón de roble negro coronado con un cristal arcano que amplifica cualquier hechizo.",
        "imgRPG/04_baston_magico.png"
    ),
    new Item(
        5,
        "Espada de Fuego Eterno",
        "Armas",
        450,
        "Una espada forjada en las entrañas de un volcán. Su hoja arde con llamas que nunca se apagan.",
        "imgRPG/05_espada.png"
    ),
    new Item(
        6,
        "Escudo del Guardián Real",
        "Armaduras",
        275,
        "Escudo de acero blindado con el emblema del reino. Ha protegido a tres generaciones de reyes.",
        "imgRPG/06_escudo.png"
    ),
    new Item(
        7,
        "Casco del Caballero Errante",
        "Armaduras",
        240,
        "Yelmo de acero pulido con visera reforzada. Ha sobrevivido a cien batallas y sigue sin una abolladura.",
        "imgRPG/07_casco.png"
    ),
    new Item(
        8,
        "Armadura de Dragón Escarlata",
        "Armaduras",
        900,
        "Placas hechas con escamas de dragón rojo. Resiste el fuego, el acero y la mayoría de los conjuros.",
        "imgRPG/08_armadura.png"
    ),
    new Item(
        9,
        "Botas del Viento Veloz",
        "Armaduras",
        210,
        "Botas de cuero encantado que aligeran cada paso. Ideales para huir de problemas o perseguirlos.",
        "imgRPG/09_botas.png"
    ),
    new Item(
        10,
        "Capa de las Sombras",
        "Armaduras",
        410,
        "Capa tejida con hilo de araña de la noche. Permite al portador fundirse con la oscuridad.",
        "imgRPG/10_capa.png"
    ),
    new Item(
        11,
        "Poción de Vida Mayor",
        "Pociones",
        60,
        "Elixir carmesí que cierra heridas graves y devuelve el vigor al instante.",
        "imgRPG/11_pocion_vida.png"
    ),
    new Item(
        12,
        "Elixir de Maná Azur",
        "Pociones",
        75,
        "Líquido azul brillante que restaura la energía mágica de hechiceros agotados.",
        "imgRPG/12_pocion_mana.png"
    ),
    new Item(
        13,
        "Brebaje Verde del Herbolario",
        "Pociones",
        50,
        "Mezcla de hierbas de pantano que cura venenos y enfermedades. Su sabor es horrible, pero funciona.",
        "imgRPG/13_pocion_verde.png"
    ),
    new Item(
        14,
        "Pergamino de Bola de Fuego",
        "Pergaminos",
        120,
        "Pergamino antiguo con un hechizo de fuego listo para ser invocado. De un solo uso.",
        "imgRPG/14_pergamino.png"
    ),
    new Item(
        15,
        "Grimorio de los Arcanos",
        "Libros",
        680,
        "Libro encuadernado en cuero con cientos de hechizos olvidados. Las páginas se reescriben solas.",
        "imgRPG/15_libro_magico.png"
    ),
    new Item(
        16,
        "Cofre del Tesoro Maldito",
        "Misceláneos",
        999,
        "Cofre de madera reforzado con hierro y cerrado con un candado ancestral. Nadie sabe qué hay dentro... ni quién lo dejó.",
        "imgRPG/16_cofre.png"
    )
];