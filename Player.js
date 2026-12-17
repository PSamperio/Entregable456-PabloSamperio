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
        const indexToDelete=this.inventory.findIndex(i=> i.id===item.id);

            if(indexToDelete!==-1){
                this.inventory.splice(indexToDelete, 1);

            }
    }

    addGold(amount){
        this.gold+=amount;
    }
    
}