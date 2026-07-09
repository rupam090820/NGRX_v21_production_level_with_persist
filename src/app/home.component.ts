import { ChangeDetectionStrategy, Component } from '@angular/core';

import { CartsComponent } from './features/carts/carts.component';
import { ProductsComponent } from './features/products/products.component';

@Component({
  selector: 'app-home',
  imports: [ProductsComponent, CartsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero">
      <p class="eyebrow">Standalone + signals + functional NgRx effects</p>
      <h1>Root-registered Products and Carts features</h1>
      <p>
        Both slices are registered in app.config.ts. The Users feature is registered only on
        the /users route.
      </p>
    </section>

    <div class="dashboard-grid">
      <app-products />
      <app-carts />
    </div>
  `,
})
export class HomeComponent {}
