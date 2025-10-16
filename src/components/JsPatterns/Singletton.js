class President {
    constructor(name) {
        if (President.instance) {
            return President.instance
        }

        this.name = name;
        President.instance = this;
    }

    getName() {
        return this.name;
    }
}

const president1 = new President("John")
const president2 = new President("Carlos")

console.log(president1.getName())
console.log(president2.getName())
console.log(president1 === president2)