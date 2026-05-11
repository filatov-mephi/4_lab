interface Subscriber {
    update(news: string): void;
}

class NewsPublisher {
    private subscribers: Subscriber[] = [];

    subscribe(sub: Subscriber): void {
        this.subscribers.push(sub);
    }

    unsubscribe(sub: Subscriber): void {
        const idx = this.subscribers.indexOf(sub);
        if (idx !== -1) {
            this.subscribers.splice(idx, 1);
        }
    }

    publish(news: string): void {
        for (let i = 0; i < this.subscribers.length; i++) {
            this.subscribers[i].update(news);
        }
    }
}

class EmailSubscriber implements Subscriber {
    private email: string;

    constructor(email: string) {
        this.email = email;
    }

    update(news: string): void {
        console.log('Email to ' + this.email + ': ' + news);
    }
}

class SmsSubscriber implements Subscriber {
    private phone: string;

    constructor(phone: string) {
        this.phone = phone;
    }

    update(news: string): void {
        console.log('SMS to ' + this.phone + ': ' + news);
    }
}

const publisher = new NewsPublisher();
const email = new EmailSubscriber('user@example.com');
const sms = new SmsSubscriber('+79999999999');

publisher.subscribe(email);
publisher.subscribe(sms);
publisher.publish('Breaking news!');

publisher.unsubscribe(sms);
publisher.publish('Another news');
