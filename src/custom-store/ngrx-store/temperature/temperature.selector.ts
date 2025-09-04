import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TemperatureState } from './temperature.reducer';

export const selectTemperatureState =
    createFeatureSelector<TemperatureState>('temperature');

export const selectTemperature = createSelector(
    selectTemperatureState,
    (state: TemperatureState) => state.data
);

export const selectIsTemperatureOn = createSelector(
    selectTemperature,
    temperature => temperature.status === 'on'
);
