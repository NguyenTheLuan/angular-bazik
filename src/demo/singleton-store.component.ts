import { Component, inject, OnInit } from '@angular/core';
import { SingletonStore } from '~/custom-store/singleton-store/singleton-store.store';
import { CardLayoutComponent } from '~/common/card-layout/card-layout.component';
import { Temperature } from '~/common/interface/temperature.interface';

@Component({
    selector: 'app-singleton-store',
    template: `
        <app-card-layout
            title="Singleton Store"
            subtitle="Real-time weather data management"
            [hasActions]="true"
            variant="elevated"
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
export class SingletonStoreComponent implements OnInit {
    windRate: number;
    temperature: Temperature;
    isOn: boolean;

    private _singletonStore = inject(SingletonStore);

    ngOnInit(): void {
        this._callData();
    }

    private _callData() {
        this._singletonStore.windrate$.getWindrate().subscribe(windRate => {
            console.log('Wind rate updated:', windRate);
            this.windRate = windRate.wind_rate;
        });

        this._singletonStore.temperature$.value$.subscribe(temperature => {
            console.log('Temperature updated:', temperature);
            this.temperature = temperature;
            this.isOn = temperature.status === 'on';
        });

        // // Initial data fetch
        // this._singletonStore.temperature$.getTemperature().subscribe();
    }

    refreshData(): void {
        this._singletonStore.temperature$.getTemperature().subscribe();
    }

    toggle(): void {
        console.log('Toggling temperature status...');
        this._singletonStore.temperature$
            .toggleStatus(this.isOn ? 'off' : 'on')
            .subscribe(
                response => console.log('Status toggled:', response),
                error => console.error('Error toggling status:', error)
            );
    }

    increaseTemperature(amount: number): void {
        const newTemperature = this.temperature.temperature + amount;
        console.log(`Setting temperature to: ${newTemperature}`);

        this._singletonStore.temperature$
            .setTemperature(newTemperature)
            .subscribe(
                response => console.log('Temperature updated:', response),
                error => console.error('Error updating temperature:', error)
            );
    }
}
