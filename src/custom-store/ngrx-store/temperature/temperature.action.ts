import { createAction, props } from '@ngrx/store';
import { Temperature } from '~/common/interface/temperature.interface';

export const loadTemperature = createAction('[Temperature] Load Temperature');

export const loadTemperatureSuccess = createAction(
    '[Temperature] Load Temperature Success',
    props<{ temperature: Temperature }>()
);

export const updateTemperature = createAction(
    '[Temperature] Update Temperature',
    props<{ data: Partial<Temperature> }>()
);

export const updateTemperatureSuccess = createAction(
    '[Temperature] Update Temperature Success',
    props<{ temperature: Temperature }>()
);

export const toggleTemperatureStatus = createAction(
    '[Temperature] Toggle Status',
    props<{ status: 'on' | 'off' }>()
);
