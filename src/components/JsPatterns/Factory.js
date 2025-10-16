class FoodFactory {
    static createFood(type) {
        if (type === 'pizza') {
            return new Pizza()
        } else if (type === 'burger') {
            return new Burger()
        }
    }
}

class Pizza {
    name = 'Pizza'
}

class Burger {
    name = 'Burger'
}

const myLunch = FoodFactory.createFood('pizza')
console.log(myLunch.name)