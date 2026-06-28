import { animate, group, query, style, transition, trigger } from '@angular/animations';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
  animations: [
    trigger('routeAnimations', [
      transition('* <=> *', [
        query(':enter, :leave', [style({ position: 'absolute', width: '100%' })], { optional: true }),
        group([
          query(':leave', [animate('180ms ease', style({ opacity: 0, transform: 'translateY(10px)' }))], {
            optional: true,
          }),
          query(':enter', [
            style({ opacity: 0, transform: 'translateY(12px)' }),
            animate('220ms ease', style({ opacity: 1, transform: 'translateY(0)' })),
          ], { optional: true }),
        ]),
      ]),
    ]),
  ],
})
export class App {
  getRouteAnimationData(outlet: RouterOutlet) {
    return outlet?.activatedRouteData?.['animation'];
  }
}
