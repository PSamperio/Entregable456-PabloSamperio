export class Player{
    constructor(name, code, age, playerClass){
        this.name=name;
        this.code=code;
        this.age=age;
        this.playerClass=playerClass;
        this.gold=500;
        this.inventory=[];
        this.missionsCompleted=0;
        this.createdAt=new Date();

    }


    canBeBought(price){
        if(price>this.gold){
            return false;
        }else{
            return true;
        }
    }


    buy(){

    }

    sell(){

    }

    addGold(amount){

    }
    
}