interface DiscountStrategy {
    apply(price: number): number;
}

class NoDiscount implements DiscountStrategy {
    apply(price: number): number {
        return price;
    }
}

class PercentDiscount implements DiscountStrategy {
    private percent: number;

    constructor(percent: number) {
        this.percent = percent;
    }

    apply(price: number): number {
        return price * (1 - this.percent / 100);
    }
}

class FixedDiscount implements DiscountStrategy {
    private amount: number;

    constructor(amount: number) {
        this.amount = amount;
    }

    apply(price: number): number {
        const result = price - this.amount;
        if (result < 0) return 0;
        return result;
    }
}

class Cart {
    private strategy: DiscountStrategy;

    constructor(strategy: DiscountStrategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy: DiscountStrategy): void {
        this.strategy = strategy;
    }

    checkout(price: number): number {
        return this.strategy.apply(price);
    }
}

const cart = new Cart(new NoDiscount());
console.log(cart.checkout(1000));

cart.setStrategy(new PercentDiscount(10));
console.log(cart.checkout(1000));

cart.setStrategy(new FixedDiscount(200));
console.log(cart.checkout(1000));
