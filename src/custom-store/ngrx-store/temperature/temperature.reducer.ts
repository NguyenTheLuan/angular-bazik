import { createReducer, on } from '@ngrx/store';
import { Temperature } from '~/common/interface/temperature.interface';
import {
    loadTemperature,
    loadTemperatureSuccess,
    toggleTemperatureStatus,
    updateTemperature,
    updateTemperatureSuccess,
} from './temperature.action';

export interface TemperatureState {
    data: Temperature;
    loading: boolean;
}

export const initialState: TemperatureState = {
    data: { temperature: 0, status: 'off' },
    loading: false,
};

export const temperatureReducer = createReducer(
    initialState,

    on(loadTemperature, state => ({
        ...state,
        loading: true,
    })),

    on(loadTemperatureSuccess, (state, { temperature }) => ({
        ...state,
        data: temperature,
        loading: false,
    })),

    on(updateTemperature, state => ({
        ...state,
        loading: true,
    })),

    on(updateTemperatureSuccess, (state, { temperature }) => ({
        ...state,
        data: temperature,
        loading: false,
    })),

    on(toggleTemperatureStatus, (state, { status }) => ({
        ...state,
        data: { ...state.data, status },
    }))
);
