class Mammal {
    constructor(name) {
        this.name = name;
        this.type = "warm-blooded";
    }
    eat() {
        console.log("i am eating...")
    }
}

class Cat extends Mammal {
    constructor(name) {
        super(name)
    }
    meow() {
        console.log("meow...")
    }
}

let cat1 = new Cat("kitty")
console.log(cat1)
cat1.meow()
