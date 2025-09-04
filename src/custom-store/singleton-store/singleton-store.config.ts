import { TemperatureSubject } from './temperature.subject';
import { WindrateSubject } from './wind-rate.subject';

export abstract class SingletonStoreConfig {
    abstract windrate$: WindrateSubject;
    abstract temperature$: TemperatureSubject;
}
