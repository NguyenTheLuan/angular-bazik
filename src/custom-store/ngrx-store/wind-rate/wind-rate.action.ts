import { createAction, props } from '@ngrx/store';
import { WindRate } from '~/common/interface/wind-rate.interface';

export const loadWindRate = createAction('[Wind Rate] Load Wind Rate');

export const updateWindRate = createAction(
    '[Wind Rate] Update Wind Rate',
    props<{ data: Partial<WindRate> }>()
);

export const setWindRate = createAction(
    '[Wind Rate] Set Wind Rate',
    props<{ value: number }>()
);
