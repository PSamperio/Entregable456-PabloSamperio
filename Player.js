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


    buy(item){
        if(this.canBeBought(item.price)===true){
            this.inventory.push(item);
            this.gold-=item.price;
            return true;
        }else{
            return false;
        }

    }

    sell(item, player){
        player.addGold(item.giveBack());
    }

    addGold(amount){
        this.gold+=amount;
    }
    
}