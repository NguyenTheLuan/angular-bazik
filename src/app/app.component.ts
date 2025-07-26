import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet],
    templateUrl: './app.component.html',
})
export class AppComponent {
    title = 'ng-demo';
    params =
        'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptates libero incidunt praesentium molestiae architecto dolore ea? Dolorem a labore deleniti laborum aperiam, commodi eligendi rem blanditiis ipsum, officiis doloribus temporibus?Lorem, ipsum dolor sit amet consectetur adipisicing elit. Obcaecati, rerum distinctio et quasi officia fuga quas saepe ratione consectetur sit quaerat adipisci aut nam omnis sed repudiandae voluptas quos illum?';
}
