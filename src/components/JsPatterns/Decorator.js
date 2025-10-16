class Coffee {
    cost() {
        return 5
    }
}

class MilkDecorator {
    constructor(coffee) {
        this.coffee = coffee
    }

    cost() {
        return this.coffee.cost() + 2
    }
}

let myCoffee = new Coffee()
console.log(myCoffee.cost())

myCoffee = new MilkDecorator(myCoffee)
console.log(myCoffee.cost())