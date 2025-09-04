import { inject } from '@angular/core';
import { BehaviorSubject, Observable, tap, catchError, of } from 'rxjs';
import { HttpsService } from '~/common/https/https.service';
import { Temperature } from '~/common/interface/temperature.interface';

interface ITemperatureSubject {
    value$: BehaviorSubject<Temperature>;
    getTemperature(): Observable<Temperature>;
    toggleStatus(value: 'on' | 'off'): Observable<Temperature>;
    setTemperature(value: number): Observable<Temperature>;
    updateTemperature(data: Partial<Temperature>): Observable<Temperature>;
}

export class TemperatureSubject implements ITemperatureSubject {
    value$: BehaviorSubject<Temperature>;

    private _httpsService = inject(HttpsService);

    constructor(defaultValue: Temperature) {
        this.value$ = new BehaviorSubject<Temperature>(defaultValue);
        // Load initial data from API
        this.getTemperature().subscribe();
    }

    getTemperature(): Observable<Temperature> {
        return this._httpsService.get<Temperature>('/temperature').pipe(
            tap((temperature: Temperature) => {
                this.value$.next(temperature);
            }),
            catchError(error => {
                console.error('Error fetching temperature:', error);
                return of(this.value$.value);
            })
        );
    }

    toggleStatus(value: 'on' | 'off'): Observable<Temperature> {
        return this.updateTemperature({ status: value });
    }

    setTemperature(value: number): Observable<Temperature> {
        return this.updateTemperature({ temperature: value });
    }

    updateTemperature(data: Partial<Temperature>): Observable<Temperature> {
        return this._httpsService.post('/temperature', data).pipe(
            tap((response: any) => {
                const temperature = response as Temperature;
                this.value$.next(temperature);
            }),
            catchError(error => {
                console.error('Error updating temperature:', error);
                // Revert to previous state on error
                return of(this.value$.value);
            })
        );
    }
}
