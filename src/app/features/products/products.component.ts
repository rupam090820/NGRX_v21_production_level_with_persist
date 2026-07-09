import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';

import { productActions } from './products.actions';
import { productsFeature } from './products.feature';

@Component({
  selector: 'app-products',
  imports: [CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="panel">
      <div class="panel-header">
        <div>
          <p class="eyebrow">Root feature</p>
          <h2>Products</h2>
        </div>
        <span>{{ productCount() }} loaded</span>
      </div>

      <label class="search">
        <span>Search products</span>
        <input
          type="search"
          [value]="searchQuery()"
          (input)="onSearch($any($event.target).value)"
          placeholder="phone, laptop, beauty..."
        />
      </label>

      @if (loading()) {
        <p class="status">Loading products...</p>
      } @else if (error()) {
        <p class="status error">{{ error() }}</p>
      } @else {
        <div class="product-grid">
          @for (product of products(); track product.id) {
            <article class="product-card">
              <img [src]="product.thumbnail" [alt]="product.title" />
              <div>
                <h3>{{ product.title }}</h3>
                <p>{{ product.category }}</p>
                <strong>{{ product.price | currency }}</strong>
              </div>
            </article>
          }
        </div>
      }
    </section>
  `,
})
export class ProductsComponent implements OnInit {
  private readonly store = inject(Store);

  // selectSignal reads NgRx selectors as Angular signals without wrapping store.select().
  protected readonly products = this.store.selectSignal(productsFeature.selectFilteredProducts);
  protected readonly productCount = this.store.selectSignal(productsFeature.selectProductCount);
  protected readonly loading = this.store.selectSignal(productsFeature.selectLoading);
  protected readonly error = this.store.selectSignal(productsFeature.selectError);
  protected readonly searchQuery = this.store.selectSignal(productsFeature.selectSearchQuery);

  ngOnInit(): void {
    this.store.dispatch(productActions.load());
  }

  protected onSearch(searchQuery: string): void {
    this.store.dispatch(productActions.search({ searchQuery }));
  }
}
