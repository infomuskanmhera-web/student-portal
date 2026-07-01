import { animate, group, query, style, transition, trigger } from '@angular/animations';
import { AfterViewInit, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
  animations: [
    trigger('routeAnimations', [
      transition('* <=> *', [
        query(':enter, :leave', [
          style({
            display: 'block',
            left: 0,
            position: 'absolute',
            right: 0,
            top: 0,
            width: '100%',
          }),
        ], { optional: true }),
        group([
          query(':leave', [
            animate('320ms ease-in', style({ opacity: 0, transform: 'translateX(-45px)' })),
          ], {
            optional: true,
          }),
          query(':enter', [
            style({ opacity: 0, transform: 'translateX(45px)' }),
            animate('420ms 80ms ease-out', style({ opacity: 1, transform: 'translateX(0)' })),
          ], { optional: true }),
        ]),
      ]),
    ]),
  ],
})
export class App implements AfterViewInit {
  private destroyRef = inject(DestroyRef);
  private observer?: IntersectionObserver;

  constructor(private router: Router) {}

  ngAfterViewInit(): void {
    this.prepareScrollAnimations();

    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        setTimeout(() => this.prepareScrollAnimations(), 80);
      });
  }

  getRouteAnimationData(outlet: RouterOutlet) {
    return outlet?.activatedRouteData?.['animation'];
  }

  private prepareScrollAnimations(): void {
    const elements = document.querySelectorAll<HTMLElement>(
      '.route-wrapper section, .simple-card, .highlight-card, .course-preview-card, .latest-post-card, .trainer-card, .stat-box, .about-image-box, .story-image-grid, .commitment-photos'
    );

    this.observer?.disconnect();
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    elements.forEach((element, index) => {
      element.classList.remove('reveal-visible');
      element.classList.add('scroll-reveal');
      element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
      this.observer?.observe(element);
    });
  }
}
