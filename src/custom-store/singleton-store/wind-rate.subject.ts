import { inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpsService } from '~/common/https/https.service';
import { WindRate } from '~/common/interface/wind-rate.interface';

interface IwindrateSubject {
    value$: BehaviorSubject<WindRate>;
    getWindrate(): Observable<WindRate>;
    setWindrate(value: number): void;
}

export class WindrateSubject implements IwindrateSubject {
    value$: BehaviorSubject<WindRate>;

    private _httpsService = inject(HttpsService);

    constructor(defaultValue: WindRate) {
        this.value$ = new BehaviorSubject<WindRate>(defaultValue);
    }

    getWindrate(): Observable<WindRate> {
        return this._httpsService.get('/wind-rate');
    }

    setWindrate(value: number): void {
        throw new Error('Method not implemented.');
    }
}
