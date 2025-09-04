import { ApplicationConfig } from '@angular/core';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import {
    temperatureReducer,
    TemperatureState,
} from './temperature/temperature.reducer';
import { TemperatureEffects } from './temperature/temperature.effect';
import { windRateReducer, WindRateState } from './wind-rate/wind-rate.reducer';
import { WindRateEffects } from './wind-rate/wind-rate.effect';

export interface AppState {
    temperature: TemperatureState;
    windRate: WindRateState;
}

// Reducers Map
export const reducers = {
    temperature: temperatureReducer,
    windRate: windRateReducer,
};

// Store Configuration
export function provideNgrxStore(): ApplicationConfig['providers'] {
    return [
        provideStore(reducers),
        provideEffects([TemperatureEffects, WindRateEffects]),
        provideStoreDevtools({
            maxAge: 25,
            logOnly: false,
            autoPause: true,
            trace: false,
            traceLimit: 75,
        }),
    ];
}
