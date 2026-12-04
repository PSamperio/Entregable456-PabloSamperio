import { Player } from "./Player.js";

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
        
        const player=new Player(
            nameWritten.value,
            codeWritten.value,
            ageWritten.value,
            classWritten.value
        )

        localStorage.setItem("dataPlayer", JSON.stringify(player));
        alert()

        const characterView=document.getElementById("character-view");
        characterView.setAttribute("hidden", true);

        console.log(player);
    }else{
        console.log("false");
    }
});



