class RealCelebrity {
    greet() {
        console.log("Hello, I'm the real celebrity!")
    }
}

class CelebrityProxy {
    constructor() {
        this.realCelebrity = new RealCelebrity()
    }

    greet() {
        console.log("Checking if you have access...")
        this.realCelebrity.greet()
    }
}

const proxy = new CelebrityProxy()
proxy.greet()