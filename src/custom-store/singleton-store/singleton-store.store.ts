import { Injectable } from '@angular/core';
import { SingletonStoreConfig } from './singleton-store.config';
import { TemperatureSubject } from './temperature.subject';
import { WindrateSubject } from './wind-rate.subject';

@Injectable({ providedIn: 'root' })
export class SingletonStore extends SingletonStoreConfig {
    windrate$ = new WindrateSubject({ wind_rate: 0 });
    temperature$ = new TemperatureSubject({ temperature: 0, status: 'off' });
}
