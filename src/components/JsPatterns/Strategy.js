class BusStrategy {
    travel() {
        console.log("Traveling by bus...")
    }
}

class CarStrategy {
    travel() {
        console.log("Traveling by car...")
    }
}

class BicycleStrategy {
    travel() {
        console.log("Traveling by bicycle...")
    }
}

class TravelContext {
    setStrategy(strategy) {
        this.strategy = strategy
    }

    executeStrategy() {
        this.strategy.travel()
    }
}

const travel = new TravelContext()
travel.setStrategy(new BusStrategy())
travel.executeStrategy()

travel.setStrategy(new BicycleStrategy())
travel.executeStrategy()