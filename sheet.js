const player = JSON.parse(localStorage.getItem("dataPlayer"));

if (player !== null) {
    document.getElementById("sheet-name").textContent = "Nombre: " + player.name;
    document.getElementById("sheet-code").textContent = "Código: " + player.code;
    document.getElementById("sheet-age").textContent = "Edad: " + player.age;
    document.getElementById("sheet-class").textContent = "Clase: " + player.playerClass;
    document.getElementById("sheet-gold").textContent = "Oro: " + player.gold;
    document.getElementById("sheet-items").textContent = "Objetos: " + player.inventory.length;
    document.getElementById("sheet-missions").textContent = "Misiones completadas: " + player.missionsCompleted;
    document.getElementById("sheet-created").textContent = "Creado: " + new Date(player.createdAt).toLocaleString("es-ES");
}

document.getElementById("close-button").addEventListener("click", () => {
    window.close();
});