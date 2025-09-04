import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap } from 'rxjs/operators';
import { HttpsService } from '~/common/https/https.service';
import { WindRate } from '~/common/interface/wind-rate.interface';
import { loadWindRate, updateWindRate, setWindRate } from './wind-rate.action';

@Injectable()
export class WindRateEffects {
    private actions$ = inject(Actions);
    private httpsService = inject(HttpsService);

    loadWindRate$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadWindRate),
            switchMap(() =>
                this.httpsService.get<WindRate>('/wind-rate').pipe(
                    map((windRate: WindRate) =>
                        updateWindRate({ data: windRate })
                    ),
                    catchError(error => {
                        console.error('Error fetching wind rate:', error);
                        return of({ type: 'NO_ACTION' });
                    })
                )
            )
        )
    );

    setWindRate$ = createEffect(() =>
        this.actions$.pipe(
            ofType(setWindRate),
            switchMap(({ value }) =>
                this.httpsService.post('/wind-rate', { wind_rate: value }).pipe(
                    map((response: any) => {
                        const windRate = response as WindRate;
                        return updateWindRate({ data: windRate });
                    }),
                    catchError(error => {
                        console.error('Error setting wind rate:', error);
                        return of({ type: 'NO_ACTION' });
                    })
                )
            )
        )
    );
}
