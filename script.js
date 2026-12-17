import { Player } from "./Player.js";
import { Item } from "./Item.js";
import { Record } from "./Record.js";
import { missions, items } from "./data.js";
//player instanciado, lo creamos aqui fuera y luego con loadPlayer
let player = null;
//el historial
let records = [];
/**
 * CheckStorahge para comprobar si hay ya un usuario guardado en ek localStorage,
 * si lo hay formulario a hidden, sino, se muestra.
 */
function checkStorage() {
    if (localStorage.getItem("dataPlayer") !== null) {
        const characterView = document.getElementById("character-view");
        characterView.setAttribute("hidden", true);
        loadPlayer();
        loadRecords();
        showGame();
        showHistoryRecord();

    } else {
        showForm();
    }
}

function formatDate(date) {
    return new Date(date).toLocaleString("es-ES", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

//lo llamamos lo primero para comprobarlo antes de hacer ninguna otra cosa
checkStorage();
const missionList = document.getElementById("mission-list");
newMission();
generateShop();
//botones del header, ayuda, ficha personaje y el juego(tienda)
const navButtons = document.querySelectorAll(".navButtons");

//les añadimos los listeners
for (let navB of navButtons) {
    navB.addEventListener("click", (event) => {
        //para la pestaña de la ficha del personaje
        if(event.target.id==="sheet"){
            openSheet();
        }
        //solo van a llamar a showViews q es la funcion que va a gestionar q secciones se muestran
        showViews(event);
    });
}

//funciin para mostar las secciones que queremos segun que boton se pinche
function showViews(event) {

    const views = document.querySelectorAll(".view");
    for (let v of views) {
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
function trimmer(param) {
    param = param.trim();
    if (param === "") {
        return undefined;
    }
    return param;
}

function inputChecker(name, code, age) {

    const nameError = document.getElementById("error-name");
    const codeError = document.getElementById("error-code");
    const ageError = document.getElementById("error-age");
    //contador para asegurarse de q esta todo correcto
    let counterInvalid = 0;
    //patrones
    const patternName = /^[a-zA-Z]{3,}$/;
    const patternCode = /^ADV-\d{3}[a-z]$/;

    //el pattern del name
    if (!patternName.test(trimmer(name.value))) {
        nameError.textContent = "Nombre no valido(minimo 3 caracteres)";
        //name.classList.add("invalid");
        counterInvalid++;
    } else {
        nameError.textContent = "";
        //name.classList.remove("invalid");
    }
    //el pattern del code
    if (!patternCode.test(trimmer(code.value))) {
        codeError.textContent = "Codigo no valido";
        //code.classList.add("invalid");
        counterInvalid++;
    } else {
        codeError.textContent = "";
        //code.classList.remove("invalid");
    }

    if (age.value < 18 || age.value > 99) {
        ageError.textContent = "Edad no valida(18 - 99 años)"
        counterInvalid++;
    } else {
        ageError.textContent = "";
    }


    //si todo esta bien
    if (counterInvalid === 0) {
        console.log("guardando personaje...");
        return true;
    }

    return false;
}

const form = document.getElementById("form-character");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameWritten = document.getElementById("input-name");
    const codeWritten = document.getElementById("input-code");
    const ageWritten = document.getElementById("input-age");
    const classWritten = document.getElementById("input-class");


    //se q aqui hay q hacer algo pa no repetirlo, pero con la comprobacion directa a la vez q lo llamaba no me funcionaba,
    //quizá estaba haciendo alguna tonteria mal, ya lo arreglaré
    inputChecker(nameWritten, codeWritten, ageWritten);
    if (inputChecker(nameWritten, codeWritten, ageWritten) === true) {
        console.log("true");

        player = new Player(
            nameWritten.value,
            codeWritten.value,
            ageWritten.value,
            classWritten.value
        )

        savePlayer();

        //pruebas para que en el alert salga el nombre (probablemente a cambiar)
        const userPlayerTry = localStorage.getItem("dataPlayer");
        const rebuiltPlayer = JSON.parse(userPlayerTry);

        alert("BIENVENIDO " + rebuiltPlayer.name);

        const characterView = document.getElementById("character-view");
        characterView.setAttribute("hidden", true);

        console.log(player);


        showGame();
    } else {
        console.log("false");
    }
});


function loadPlayer() {
    const playerData = JSON.parse(localStorage.getItem("dataPlayer"));
    //console.log(playerData);
    player = new Player(
        playerData.name,
        playerData.code,
        playerData.age,
        playerData.playerClass
    );
    player.gold = playerData.gold;
    player.missionsCompleted = playerData.missionsCompleted;
    player.inventory = playerData.inventory.map(i => {
        return new Item(
            i.id,
            i.name,
            i.category,
            i.price,
            i.description,
            i.image
        );
    });
    player.createdAt = playerData.createdAt;
}

//loadPlayer();

function showPlayerInfo() {
    const infoName = document.getElementById("info-name");
    infoName.textContent = player.name;

    const infoCode = document.getElementById("info-code");
    infoCode.textContent = player.code;

    const infoAge = document.getElementById("info-age");
    infoAge.textContent = player.age;

    const infoClass = document.getElementById("info-class");
    infoClass.textContent = player.playerClass;

    //nuevas
    const infoGold = document.getElementById("info-gold");
    infoGold.textContent = player.gold;

    const infoInventoryAmount = document.getElementById("info-inventoryAmount");
    infoInventoryAmount.textContent = player.inventoryAmount;

    const infoMissionsCompleted = document.getElementById("info-missionsCompleted");
    infoMissionsCompleted.textContent = player.missionsCompleted;

    const infoCreatedAt = document.getElementById("info-createdAt");
    infoCreatedAt.textContent = formatDate(player.createdAt);
}

function showGame() {
    const gameView = document.getElementById("game-view");
    gameView.removeAttribute("hidden");

    showPlayerInfo();
    showInventory();
}
//para mostar el formulario cuando el storageChecker sea null
function showForm() {
    const formView = document.getElementById("character-view");
    formView.removeAttribute("hidden");
}

function savePlayer() {
    localStorage.setItem("dataPlayer", JSON.stringify(player));
}

function saveRecords() {
    localStorage.setItem("dataRecords", JSON.stringify(records));
}

function loadRecords() {
    const data = JSON.parse(localStorage.getItem("dataRecords")) || [];
    records = data.map(r => {
        const record = new Record(r.description, r.ammount);
        record.date = r.date; // conserva la fecha original, si no saldría la de hoy
        return record;
    });
}

function addRecord(description, ammount) {
    records.push(new Record(description, ammount));
    saveRecords();
    showHistoryRecord();
}

//Array de las misiones
function newMission() {
    missionList.innerHTML = "";


    const mission = missions[Math.floor(Math.random() * missions.length)];

    const nuevoElemento = document.createElement("li");
    nuevoElemento.textContent = mission.title;

    const doMissionB = document.createElement("button");
    doMissionB.textContent = "ACEPTAR MISION";
    nuevoElemento.append(doMissionB);
    doMissionB.addEventListener("click", () => {
        doMission(player, mission);
    });

    const declineMissionB = document.createElement("button");
    declineMissionB.textContent = "RECHAZAR MISION"
    nuevoElemento.append(declineMissionB);
    declineMissionB.addEventListener("click", () => {
        const missionResult = document.getElementById("mission-result");
        missionResult.textContent="";
        newMission();
    });

    missionList.append(nuevoElemento);

}

//funcionn pa hacer las misiones, con el player q seamos y el titulo de la mision
function doMission(player, mission) {
    
    const missionResult = document.getElementById("mission-result");
    
    if (Math.random() < 0.5) {
        missionResult.textContent = "Mision fallida";
        addRecord(mission.title + " - Mision fallida", "+0");
        return;
    }

    const reward = mission.getReward();
    player.addGold(reward);
    player.missionsCompleted++;
    missionResult.textContent = "Mision completada";
    addRecord(mission.title + " - Mision completada", "+" + reward);

    newMission();
    showPlayerInfo();
    savePlayer();
}

function generateShop() {
    const itemList = document.getElementById("item-list");
    items.forEach(item => {

        //nombre
        const newProduct = document.createElement("li");
        newProduct.textContent = item.name;

        //para asignarle un id al elemento html y asi luego podemos comparar el id del q salta en el listenner con este
        newProduct.dataset.id = item.id;
        newProduct.dataset.name = item.name
        newProduct.dataset.category = item.category;

        newProduct.classList.add("shop-li");

        const productImage = document.createElement("img");
        productImage.setAttribute("src", item.image);
        newProduct.append(productImage);
        //categoria
        const productCategory = document.createElement("p");
        productCategory.textContent = item.category;
        newProduct.append(productCategory);
        //descripcion
        const productDescription = document.createElement("p");
        productDescription.textContent = item.description;
        newProduct.append(productDescription);
        //precio

        const productPrice = document.createElement("p");
        productPrice.textContent = item.price;
        newProduct.append(productPrice);


        const buyButton = document.createElement("button");
        buyButton.textContent = "COMPRAR";
        newProduct.append(buyButton);

        itemList.append(newProduct);
    });

    itemList.addEventListener("click", (event) => {

        //PASO 1. pillamos el Li q contiene el boton clickado
        const product = event.target.parentElement;
        //PASO 2. Pasamos su id del dataset que le pusimos en generateShop() al newProduct(osea el li) a numero y lo guardamos
        const idProduct = Number(product.dataset.id);

        //PASO 3. 
        const item = items.find(i => {
            return i.id === idProduct;
        });

        if (item === undefined) {
            console.log("no existe ese objeto"); //debugeando
            return
        }

        if (player.inventory.find(i => {
            return i.id === idProduct;
        })) {
            if (!confirm("Ya tienes este objeto, quieres continuar con la compra?")) {
                return
            }
        }

        if (player.buy(item) === false) {
            alert("No tienes dinero suficiente");
        } else {
            savePlayer();
            addRecord(item.name + " comprado con exito", "-" + item.price);
        }
        showPlayerInfo();
        showInventory();
    });
}

function showInventory() {
    const inventoryList = document.getElementById("inventory-list");

    let counterTotalSellPrice = 0;
    inventoryList.innerHTML = "";
    const inventory = player.inventory;
    inventory.forEach(item => {

        console.log(item);
        //nombre
        const newProduct = document.createElement("li");
        newProduct.textContent = item.name;

        //para asignarle un id al elemento html y asi luego podemos comparar el id del q salta en el listenner con este
        newProduct.dataset.id = item.id;

        const productImage = document.createElement("img");
        productImage.setAttribute("src", item.image);
        newProduct.append(productImage);

        const productPrice = document.createElement("p");
        productPrice.textContent = item.giveBack();
        newProduct.append(productPrice);

        const buyButton = document.createElement("button");
        buyButton.textContent = "VENDER";
        newProduct.append(buyButton);

        inventoryList.append(newProduct);

        counterTotalSellPrice += item.giveBack();

    });

    inventoryList.parentElement.lastChild.textContent = "Venta total del inventario: " + counterTotalSellPrice;

}

const inventoryList = document.getElementById("inventory-list");
inventoryList.addEventListener("click", (event) => {
    if (event.target.tagName !== "BUTTON") return;

    const idItemInventory = Number(event.target.parentElement.dataset.id);
    const item = player.inventory.find(i => i.id === idItemInventory);

    if (item === undefined) {
        console.log("no existe ese objeto");
        return;
    }

    if (!confirm("Estás seguro que quieres vender este objeto?")) return;

    const sellPrice = item.giveBack();
    player.sell(item, player);
    savePlayer();
    addRecord(item.name + " vendido con exito", "+" + sellPrice);
    showInventory();
    showPlayerInfo();
});


const shopText = document.getElementById("item-searcher");
const shopCategory = document.getElementById("category-searcher");
const shopEmpty = document.getElementById("empty-shop");

function filterShop() {

    const text = shopText.value.toLowerCase();
    const category = shopCategory.value;
    let shopEmptyVisible = 0;

    document.querySelectorAll(".shop-li").forEach(item => {
        const nameMatching = item.dataset.name.toLowerCase().includes(text);

        const categoryMatching = category === "Todos" || category === item.dataset.category;
        const showItem = nameMatching && categoryMatching;

        if (!showItem) {
            item.setAttribute("hidden", true);
        } else {
            item.removeAttribute("hidden");
            shopEmptyVisible++;
        }

    });
    if (shopEmptyVisible > 0) {
        shopEmpty.setAttribute("hidden", true);
    } else {
        shopEmpty.removeAttribute("hidden");
    }
}

shopText.addEventListener("input", () => {
    filterShop();
});

shopCategory.addEventListener("change", () => {
    filterShop();
});

function showHistoryRecord() {
    const historyList = document.getElementById("history-list");

    historyList.innerHTML = "";
        records.reverse().forEach(r => {
        const record = document.createElement("li");

        const desc = document.createElement("p");
        desc.textContent = r.description;

        const ammount = document.createElement("p");
        ammount.textContent = r.ammount;

        const date = document.createElement("p");
        date.textContent = formatDate(r.date);

        record.append(desc);
        record.append(ammount);
        record.append(date);

        historyList.append(record);
    });

}

function openSheet() {
    window.open("sheet.html", "fichaPersonaje", "width=400,height=500");
}









