import { CurrencyPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { Store } from '@ngrx/store';

import { cartActions } from './carts.actions';
import { cartsFeature } from './carts.feature';

@Component({
  selector: 'app-carts',
  imports: [CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="panel">
      <div class="panel-header">
        <div>
          <p class="eyebrow">Root feature</p>
          <h2>Carts</h2>
        </div>
        <span>{{ cartCount() }} carts</span>
      </div>

      @if (loading()) {
        <p class="status">Loading carts...</p>
      } @else if (error()) {
        <p class="status error">{{ error() }}</p>
      } @else {
        <p class="summary">Combined cart value: {{ cartTotal() | currency }}</p>
        <div class="cart-list">
          @for (cart of carts(); track cart.id) {
            <button
              type="button"
              class="cart-row"
              [class.active]="cart.userId === highlightedUserId()"
              (click)="highlight(cart.userId)"
            >
              <span>User {{ cart.userId }}</span>
              <strong>{{ cart.total | currency }}</strong>
              <small>{{ cart.totalQuantity }} items</small>
            </button>
          }
        </div>

        @if (highlightedCart(); as cart) {
          <p class="summary">
            Selected cart has {{ cart.products.length }} product lines.
          </p>
        }
      }
    </section>
  `,
})
export class CartsComponent implements OnInit {
  private readonly store = inject(Store);

  // Components import only actions and the feature object, not reducer internals.
  protected readonly carts = this.store.selectSignal(
    cartsFeature.selectCartList,
  );
  protected readonly cartCount = this.store.selectSignal(
    cartsFeature.selectCartCount,
  );
  protected readonly cartTotal = this.store.selectSignal(
    cartsFeature.selectCartTotal,
  );
  protected readonly highlightedCart = this.store.selectSignal(
    cartsFeature.selectHighlightedCart,
  );
  protected readonly highlightedUserId = this.store.selectSignal(
    cartsFeature.selectHighlightedUserId,
  );
  protected readonly loading = this.store.selectSignal(
    cartsFeature.selectLoading,
  );
  protected readonly error = this.store.selectSignal(cartsFeature.selectError);

  ngOnInit(): void {
    this.store.dispatch(cartActions.load());
  }

  protected highlight(userId: number): void {
    this.store.dispatch(cartActions.highlightUser({ userId }));
  }
}
