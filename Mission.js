export class Mission{
    constructor(title, desc, minGold, maxGold){
        this.title=title;
        this.desc=desc;
        this.minGold=minGold;
        this.maxGold=maxGold;
    }

    getReward() {
        return Math.floor(Math.random() * (this.maxGold - this.minGold + 1)) + this.minGold;
    }
}