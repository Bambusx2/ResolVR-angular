import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
  standalone: true,
  imports: [RouterModule]
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
  private router = inject(Router);

  /** The contact page is itself the close, so the footer drops its "Start a project" card there. */
  readonly onContact = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map(e => e.urlAfterRedirects.split(/[?#]/)[0] === '/contact-us'),
      startWith(this.router.url.split(/[?#]/)[0] === '/contact-us')
    ),
    { initialValue: false }
  );
}
