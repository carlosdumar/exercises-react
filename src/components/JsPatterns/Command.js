class Light {
    turnOn() {
        console.log("Light is ON")
    }

    turnOff() {
        console.log("Light is OFF")
    }
}

class LightOnCommand {
    constructor(light) {
        this.light = light
    }

    execute() {
        this.light.turnOn()
    }
}

const light = new Light()
const turnOn = new LightOnCommand(light)
turnOn.execute()