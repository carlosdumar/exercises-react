class NewPublisher {
    constructor() {
        this.subscribers = []
    }

    subscribe(subscriber) {
        this.subscribers.push(subscriber)
    }

    unsubscriber(subscriber) {
        this.subscribers = this.subscriber.filter(sub => sub !== subscriber)
    }

    notify(news) {
        this.subscribers.forEach(sub => sub.update(news))
    }
}

class Subscriber {
    constructor(name) {
        this.name = name
    }

    update(news) {
        console.log(`${this.name} received news: ${news}`)
    }
}

const publisher = new NewPublisher()
const alice = new Subscriber("Alice")
const bob = new Subscriber("Bob")

publisher.subscribe(alice)
publisher.subscribe(bob)
publisher.notify("Breaking news")