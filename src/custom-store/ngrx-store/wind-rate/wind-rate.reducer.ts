import { createReducer, on } from '@ngrx/store';
import { WindRate } from '~/common/interface/wind-rate.interface';
import { loadWindRate, updateWindRate, setWindRate } from './wind-rate.action';

export interface WindRateState {
    data: WindRate;
    loading: boolean;
}

export const initialState: WindRateState = {
    data: { wind_rate: 0 },
    loading: false,
};

export const windRateReducer = createReducer(
    initialState,

    on(loadWindRate, state => ({
        ...state,
        loading: true,
    })),

    on(updateWindRate, (state, { data }) => ({
        ...state,
        data: { ...state.data, ...data },
        loading: false,
    })),

    on(setWindRate, (state, { value }) => ({
        ...state,
        data: { ...state.data, wind_rate: value },
    }))
);
