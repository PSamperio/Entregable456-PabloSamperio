export class Item{
    constructor(id, name, cateogry, price, description, image){
        this.id=id;
        this.name=name;
        this.cateogry=cateogry;
        this.price=price;
        this.description=description;
        this.image=image;
    }

    giveBack(){
        return (this.price/2);
    }
}