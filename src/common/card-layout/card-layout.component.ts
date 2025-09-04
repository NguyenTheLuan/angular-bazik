import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';

export type CardVariant = 'default' | 'elevated' | 'outlined';

@Component({
    selector: 'app-card-layout',
    templateUrl: './card-layout.component.html',
    styleUrls: ['./card-layout.component.scss'],
    imports: [NgIf],
})
export class CardLayoutComponent {
    @Input() title?: string;
    @Input() subtitle?: string;
    @Input() cardClass?: string = '';
    @Input() hasActions?: boolean = false;
    @Input() variant: CardVariant = 'default';

    get hasActionSlot(): boolean {
        return this.hasActions ?? false;
    }

    get cardClasses(): string {
        const baseClass = 'card';
        const variantClass = `card--${this.variant}`;
        return `${baseClass} ${variantClass} ${this.cardClass}`.trim();
    }
}
