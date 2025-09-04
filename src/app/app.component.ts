import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SingletonStoreComponent } from '~/demo/singleton-store.component';

@Component({
    selector: 'app-root',
    imports: [SingletonStoreComponent],
    templateUrl: './app.component.html',
})
export class AppComponent {}
