import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SingletonStoreComponent } from '~/demo/singleton-store.component';
import { NgrxStoreComponent } from '~/demo/ngrx-store.component';

@Component({
    selector: 'app-root',
    imports: [SingletonStoreComponent, NgrxStoreComponent],
    templateUrl: './app.component.html',
})
export class AppComponent {}
