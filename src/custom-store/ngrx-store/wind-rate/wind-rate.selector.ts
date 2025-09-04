import { createFeatureSelector, createSelector } from '@ngrx/store';
import { WindRateState } from './wind-rate.reducer';

export const selectWindRateState =
    createFeatureSelector<WindRateState>('windRate');

export const selectWindRate = createSelector(
    selectWindRateState,
    (state: WindRateState) => state.data
);

export const selectWindRateValue = createSelector(
    selectWindRate,
    windRate => windRate.wind_rate
);
