class OldSystem {
    request() {
        return "Old system response"
    }
}

class Adapter {
    constructor(oldSystem) {
        this.oldSystem = oldSystem
    }

    newRequest() {
        return this.oldSystem.request()
    }
}

const oldSys = new OldSystem()
const adapted = new Adapter(oldSys)

console.log(adapted.newRequest())