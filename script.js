

const header = document.getElementById("header");

/*header.addEventListener("click", (event)=>{
    if(event.target.id==="button-shop"){

        //console.log("he pulsado tienda");

        const gameSection=document.getElementById("game-view");
        gameSection.removeAttribute("hidden");

        for(const childSection of gameSection.children){
            childSection.removeAttribute("hidden");
        }

        //console.log(event.target);
        event.target.setAttribute("hidden",true);



    }

    
});*/

const navButtons = document.querySelectorAll(".navButtons");

for (let navB of navButtons) {
    navB.setAttribute("")
    navB.addEventListener("click", (event) => {

        showViews(event);

        
    });


}

function showViews(event) {
    console.log(event.target.id);

        const category=event.target.id.split("-")[1];
        const sectionToShow = document.getElementById(category + "-view");

        sectionToShow.removeAttribute("hidden");
        
        event.target.setAttributte("hidden");

        

    

    

}





