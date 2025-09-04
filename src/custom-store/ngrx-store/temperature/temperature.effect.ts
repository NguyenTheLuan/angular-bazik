import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap, tap } from 'rxjs/operators';
import { HttpsService } from '~/common/https/https.service';
import { Temperature } from '~/common/interface/temperature.interface';
import {
    loadTemperature,
    loadTemperatureSuccess,
    toggleTemperatureStatus,
    updateTemperature,
    updateTemperatureSuccess,
} from './temperature.action';

@Injectable()
export class TemperatureEffects {
    private actions$ = inject(Actions);
    private httpsService = inject(HttpsService);

    loadTemperature$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadTemperature),
            switchMap(() =>
                this.httpsService.get<Temperature>('/temperature').pipe(
                    map((temperature: Temperature) =>
                        loadTemperatureSuccess({ temperature })
                    ),
                    catchError(error => {
                        console.error('Error fetching temperature:', error);
                        return of({ type: 'NO_ACTION' });
                    })
                )
            )
        )
    );

    toggleTemperatureStatus$ = createEffect(() =>
        this.actions$.pipe(
            ofType(toggleTemperatureStatus),
            switchMap(({ status }) =>
                this.httpsService.post('/temperature', { status }).pipe(
                    map((response: any) => {
                        const temperature = response as Temperature;
                        return updateTemperatureSuccess({ temperature });
                    }),
                    catchError(error => {
                        console.error(
                            'Error toggling temperature status:',
                            error
                        );
                        return of({ type: 'NO_ACTION' });
                    })
                )
            )
        )
    );

    updateTemperature$ = createEffect(() =>
        this.actions$.pipe(
            ofType(updateTemperature),
            switchMap(({ data }) =>
                this.httpsService.post('/temperature', data).pipe(
                    map((response: any) => {
                        const temperature = response as Temperature;
                        return updateTemperatureSuccess({ temperature });
                    }),
                    catchError(error => {
                        console.error('Error updating temperature:', error);
                        return of({ type: 'NO_ACTION' });
                    })
                )
            )
        )
    );
}
