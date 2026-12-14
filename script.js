import { Player } from "./Player.js";
import { Item } from "./Item.js";
//player instanciado, lo creamos aqui fuera y luego con loadPlayer
let player=null;
/**
 * CheckStorahge para comprobar si hay ya un usuario guardado en ek localStorage,
 * si lo hay formulario a hidden, sino, se muestra.
 */
function checkStorage(){
    if(localStorage.getItem("dataPlayer")!==null){
        const characterView=document.getElementById("character-view");
        characterView.setAttribute("hidden", true);
        loadPlayer();
        showGame();
        
    }else{
        showForm();
    }
}


//lo llamamos lo primero para comprobarlo antes de hacer ninguna otra cosa
checkStorage();
const missionList=document.getElementById("mission-list");
const arrayMisiones = [
    [
        "Terminar con el rey Hechicero",
        "Infíltrate en la Ciudadela Negra y derrota al señor de las sombras antes de que complete el ritual oscuro.",
        40,
        80
    ],
    [
        "Conseguir 20 flechas",
        "Reúne madera de fresno y plumas de halcón, o negocia con el herrero del pueblo para reabastecer tu carcaj.",
        20,
        70
    ],
    [
        "Desenmascarar a la espia de Nvidia",
        "Intercepta las comunicaciones cifradas en el laboratorio y descubre quién está filtrando los planos de las tarjetas gráficas.",
        120,
        200
    ],
    [
        "Reconstruir el guantelete de Thanos",
        "Viaja a la forja estelar de Nidavellir y reúne las gemas dispersas para ensamblar el artefacto definitivo.",
        150,
        220
    ],
    [
        "encontrar las galletas Maria",
        "Registra la alacena de la cocina, interroga a tus compañeros de piso y recupera el paquete perdido antes de la hora de la merienda.",
        20,
        45
    ]
];

newMission();


const items = [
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


generateShop();
//botones del header, ayuda, ficha personaje y el juego(tienda)
const navButtons = document.querySelectorAll(".navButtons");

//les añadimos los listeners
for (let navB of navButtons){
    navB.addEventListener("click", (event) => {
        //solo van a llamar a showViews q es la funcion que va a gestionar q secciones se muestran
        showViews(event);
    });
}


//funciin para mostar las secciones que queremos segun que boton se pinche
function showViews(event) {

    const views=document.querySelectorAll(".view");
    for(let v of views){
        v.setAttribute("hidden", true);
    }

    //5. pillamos la categoria del event q llega a la funcion
    const category = event.target.id;
    //6. pillamos la seccion que teiene esa categoria en el ID
    const sectionToShow = document.getElementById(category + "-view");
    //7. le quitamos el hidden
    sectionToShow.removeAttribute("hidden");
}
//falta de implementar q se me olvidó
function trimmer(param){
    param=param.trim();
    if(param===""){
        return undefined;
    }
    return param;
}

function inputChecker(name, code, age){
    
    const nameError=document.getElementById("error-name");
    const codeError=document.getElementById("error-code");
    const ageError=document.getElementById("error-age");
    //contador para asegurarse de q esta todo correcto
    let counterInvalid=0;
    //patrones
    const patternName= /^[a-zA-Z]{3,}$/;
    const patternCode=/^ID-\d{3}[a-z]{1}$/;

    //el pattern del name
    if(!patternName.test(name.value)){
        nameError.textContent="Nombre no valido(minimo 3 caracteres)";
        //name.classList.add("invalid");
        counterInvalid++;
    }else{
        nameError.textContent="";
        //name.classList.remove("invalid");
    }
    //el pattern del code
    if(!patternCode.test(code.value)){
        codeError.textContent="Codigo no valido";
        //code.classList.add("invalid");
        counterInvalid++;
    }else{  
        codeError.textContent="";
        //code.classList.remove("invalid");
    }

    if(age.value<18 || age.value>99){
        ageError.textContent="Edad no valida(18 - 99 años)"
        counterInvalid++;
    }else{
        ageError.textContent="";
    }


    //si todo esta bien
    if(counterInvalid===0){
        console.log("guardando personaje...");
        return true;
    }

    return false;
}

const form=document.getElementById("form-character");

form.addEventListener("submit", (event)=>{
    event.preventDefault();

    const nameWritten=document.getElementById("input-name");
    const codeWritten=document.getElementById("input-code");
    const ageWritten=document.getElementById("input-age");
    const classWritten=document.getElementById("input-class");


    //se q aqui hay q hacer algo pa no repetirlo, pero con la comprobacion directa a la vez q lo llamaba no me funcionaba,
    //quizá estaba haciendo alguna tonteria mal, ya lo arreglaré
    inputChecker(nameWritten, codeWritten, ageWritten);
    if(inputChecker(nameWritten, codeWritten, ageWritten)===true){
        console.log("true");
        
        player=new Player(
            nameWritten.value,
            codeWritten.value,
            ageWritten.value,
            classWritten.value
        )

        savePlayer();

        //pruebas para que en el alert salga el nombre (probablemente a cambiar)
        const userPlayerTry=localStorage.getItem("dataPlayer");
        const rebuiltedPlayer=JSON.parse(userPlayerTry);

        alert("BIENVENIDO " + rebuiltedPlayer.name);

        const characterView=document.getElementById("character-view");
        characterView.setAttribute("hidden", true);

        console.log(player);


        showGame();
    }else{
        console.log("false");
    }
});


function loadPlayer(){
    const playerData=JSON.parse(localStorage.getItem("dataPlayer"));
    //console.log(playerData);
    player=new Player(
        playerData.name,
        playerData.code,
        playerData.age,
        playerData.playerClass
    );
    player.gold=playerData.gold;
    player.missionsCompleted=playerData.missionsCompleted;
    player.inventory=playerData.inventory;
    player.createdAt=playerData.createdAt;

}

loadPlayer();

function showPlayerInfo(){
    const infoName=document.getElementById("info-name");
    infoName.textContent=player.name;

    const infoCode=document.getElementById("info-code");
    infoCode.textContent=player.code;

    const infoAge=document.getElementById("info-age");
    infoAge.textContent=player.age;

    const infoClass=document.getElementById("info-class");
    infoClass.textContent=player.playerClass;

    //nuevas
    const infoGold=document.getElementById("info-gold");
    infoGold.textContent=player.gold;

    const infoInventoryAmount=document.getElementById("info-inventoryAmount");
    infoInventoryAmount.textContent=player.inventoryAmount;

    const infoMissionsCompleted=document.getElementById("info-missionsCompleted");
    infoMissionsCompleted.textContent=player.missionsCompleted;

    const infoCreatedAt=document.getElementById("info-createdAt");
    infoCreatedAt.textContent=player.createdAt;
}

function showGame(){
    const gameView=document.getElementById("game-view");
    gameView.removeAttribute("hidden");

    showPlayerInfo();
}
//para mostar el formulario cuando el storageChecker sea null
function showForm(){
    const formView=document.getElementById("character-view");
    formView.removeAttribute("hidden");
}

function savePlayer(){
    localStorage.setItem("dataPlayer", JSON.stringify(player));
}

//Array de las misiones
function newMission(){
    missionList.innerHTML="";

    const randNum=Math.floor(Math.random()*(arrayMisiones.length-1)+1);
    const arrayMissionIndiv=arrayMisiones[randNum];

    const nuevoElemento=document.createElement("li");
    nuevoElemento.textContent=arrayMissionIndiv[0];

    const doMissionB=document.createElement("button");
    doMissionB.textContent="ACEPTAR MISION";
    nuevoElemento.append(doMissionB);
    doMissionB.addEventListener("click", ()=>{
        doMission(player, arrayMissionIndiv[0]);
    });

    const declineMissionB=document.createElement("button");
    declineMissionB.textContent="RECHAZAR MISION";
    nuevoElemento.append(declineMissionB);
    declineMissionB.addEventListener("click", ()=>{
        newMission();
    });

    missionList.append(nuevoElemento);

}

//funcionn pa hacer las misiones, con el player q seamos y el titulo de la mision
function doMission(player, missionTittle){
    
    const missionAsked=arrayMisiones.find(m=>m[0]===missionTittle);
    const randNum=Math.floor(Math.random()*(missionAsked[3]-missionAsked[2]+1)+missionAsked[2]);

    player.addGold(randNum);
    player.missionsCompleted++;
    console.log(player.gold);
    newMission();
    showPlayerInfo();
    savePlayer();
    
}

function generateShop(){
    const itemList=document.getElementById("item-list");
    items.forEach(item=>{

        //nombre
        const newProduct=document.createElement("li");
        newProduct.textContent=item.name;


        //para asignarle un id al elemento html y asi luego podemos comparar el id del q salta en el listenner con este
        newProduct.dataset.id=item.id;
        

        const productImage=document.createElement("img");
        productImage.setAttribute("src", item.image);
        newProduct.append(productImage);
        //categoria
        const productCateogry=document.createElement("p");
        productCateogry.textContent=item.cateogry;
        newProduct.append(productCateogry);
        //descripcion
        const productDescription=document.createElement("p");
        productDescription.textContent=item.description;
        newProduct.append(productDescription);
        //precio

        const productPrice=document.createElement("p");
        productPrice.textContent=item.price;
        newProduct.append(productPrice);


        const buyButton=document.createElement("button");
        buyButton.textContent="COMPRAR";
        newProduct.append(buyButton);

        itemList.append(newProduct);


        

    });

    itemList.addEventListener("click", (event)=>{

            //PASO 1. pillamos el Li q contiene el boton clickado
            const product=event.target.parentElement;
            //PASO 2. Pasamos su id del dataset que le pusimos en generateShop() al newProduct(osea el li) a numero y lo guardamos
            const idProduct=Number(product.dataset.id);

            //PASO 3. 
            const item=items.find(i=>{
                return i.id===idProduct;
            });

            if(item===undefined){
                console.log("no existe ese objeto"); //debugeando
                return
            }

            if(player.inventory.find(i=>{
                return i.id===idProduct;
            })){
                if(!confirm("Ya tienes este objeto, quieres continuar con la compra?")){
                    return
                }
            }

            if(player.buy(item)===false){
                alert("No tienes dinero suficiente");
            }else{
                savePlayer();
            }            
           
            showPlayerInfo();

            /*

            me puse a hacer esto un poco en automatico, me lo dejo aqui pa cuando
            toque el inventario q seguro q me sirve cambiando items por el array q tenga el inventario

            const indexToDelete=items.findIndex(i=> i.id===idToDelete);

            if(indexToDelete!==-1){
                items.splice(indexToDelete, 1);

                
            }*/
        });
    
}


function showInventory(){
    
}









