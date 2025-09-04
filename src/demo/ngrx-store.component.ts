import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { CardLayoutComponent } from '~/common/card-layout/card-layout.component';
import { Temperature } from '~/common/interface/temperature.interface';
import { AppState } from '~/custom-store/ngrx-store/ngrx-store';
import {
    loadTemperature,
    toggleTemperatureStatus,
    updateTemperature,
} from '~/custom-store/ngrx-store/temperature/temperature.action';
import {
    selectTemperature,
    selectIsTemperatureOn,
} from '~/custom-store/ngrx-store/temperature/temperature.selector';
import {
    selectWindRate,
    selectWindRateValue,
} from '~/custom-store/ngrx-store/wind-rate/wind-rate.selector';
import {
    loadWindRate,
    setWindRate,
} from '~/custom-store/ngrx-store/wind-rate/wind-rate.action';

@Component({
    selector: 'app-ngrx-store',
    template: `
        <app-card-layout
            title="NgRx Store"
            subtitle="Real-time weather data management"
            [hasActions]="true"
            variant="outlined"
        >
            <!-- Header actions slot -->
            <button slot="header-action" (click)="refreshData()">🔄</button>

            <!-- Main content -->
            <div class="data-grid">
                <div class="data-item">
                    <span class="label">Wind Rate:</span>
                    <span class="value">{{ windRate }} km/h</span>
                </div>
                <div class="data-item">
                    <span class="label">Temperature:</span>
                    <span class="value">{{ temperature.temperature }}°C</span>
                    <span class="label">Status:</span>
                    <span class="value">{{ temperature.status }}</span>
                </div>
            </div>

            <!-- Action slot -->
            <button slot="action" class="flex-100" (click)="toggle()">
                Turn On/Off
            </button>
            <button
                slot="action"
                class="secondary flex-50"
                [disabled]="!isOn"
                (click)="increaseTemperature(1)"
            >
                Increase Temperature
            </button>
            <button
                slot="action"
                class="tertiary flex-50"
                [disabled]="!isOn"
                (click)="increaseTemperature(-1)"
            >
                Decrease Temperature
            </button>
        </app-card-layout>
    `,
    imports: [CardLayoutComponent],
    standalone: true,
})
export class NgrxStoreComponent implements OnInit {
    windRate: number = 0;
    temperature: Temperature = { temperature: 0, status: 'off' };
    isOn: boolean = false;

    private store = inject(Store<AppState>);

    ngOnInit(): void {
        this._callData();
    }

    private _callData() {
        // Subscribe to temperature state using selectors
        this.store.select(selectTemperature).subscribe(temperature => {
            console.log('Temperature updated:', temperature);
            this.temperature = temperature;
        });

        this.store.select(selectIsTemperatureOn).subscribe(isOn => {
            this.isOn = isOn;
        });

        // Subscribe to wind rate state
        this.store.select(selectWindRateValue).subscribe(windRate => {
            console.log('Wind rate updated:', windRate);
            this.windRate = windRate;
        });

        // Initial data load
        this.refreshData();
    }

    refreshData(): void {
        console.log('Refreshing data...');
        // Load both temperature and wind rate data
        this.store.dispatch(loadTemperature());
        this.store.dispatch(loadWindRate());
    }

    toggle(): void {
        console.log('Toggling temperature status...');
        const newStatus = this.isOn ? 'off' : 'on';
        // Just dispatch the toggle action
        this.store.dispatch(toggleTemperatureStatus({ status: newStatus }));
    }

    increaseTemperature(amount: number): void {
        const newTemperature = this.temperature.temperature + amount;
        console.log(`Setting temperature to: ${newTemperature}`);

        // Just dispatch the update action with new temperature
        this.store.dispatch(
            updateTemperature({
                data: { temperature: newTemperature },
            })
        );
    }
}
