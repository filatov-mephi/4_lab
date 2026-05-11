class KelvinThermometer {
    getKelvin(): number {
        return 295;
    }
}

interface CelsiusReader {
    getCelsius(): number;
}

class CelsiusAdapter implements CelsiusReader {
    private thermometer: KelvinThermometer;

    constructor(thermometer: KelvinThermometer) {
        this.thermometer = thermometer;
    }

    getCelsius(): number {
        return this.thermometer.getKelvin() - 273;
    }
}

const thermometer = new KelvinThermometer();
const reader: CelsiusReader = new CelsiusAdapter(thermometer);
console.log(reader.getCelsius());
