import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';

import { userActions } from './users.actions';
import { usersFeature } from './users.feature';

@Component({
  selector: 'app-users',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-panel">
      <div class="panel-header">
        <div>
          <p class="eyebrow">Route feature</p>
          <h2>Users</h2>
        </div>
        <span>Average age {{ averageAge() }}</span>
      </div>

      <label class="search">
        <span>Filter by email</span>
        <input
          type="search"
          [value]="emailQuery()"
          (input)="filter($any($event.target).value)"
          placeholder="example@dummyjson.com"
        />
      </label>

      @if (loading()) {
        <p class="status">Loading users...</p>
      } @else if (error()) {
        <p class="status error">{{ error() }}</p>
      } @else {
        <div class="user-list">
          @for (user of users(); track user.id) {
            <article class="user-row">
              <img [src]="user.image" [alt]="user.firstName + ' ' + user.lastName" />
              <div>
                <h3>{{ user.firstName }} {{ user.lastName }}</h3>
                <p>{{ user.email }}</p>
              </div>
              <strong>{{ user.age }}</strong>
            </article>
          }
        </div>
      }
    </section>
  `,
})
export class UsersComponent implements OnInit {
  private readonly store = inject(Store);

  // The route feature exposes both generated selectors and extraSelectors from one object.
  protected readonly users = this.store.selectSignal(usersFeature.selectFilteredUsers);
  protected readonly averageAge = this.store.selectSignal(usersFeature.selectAverageAge);
  protected readonly emailQuery = this.store.selectSignal(usersFeature.selectEmailQuery);
  protected readonly loading = this.store.selectSignal(usersFeature.selectLoading);
  protected readonly error = this.store.selectSignal(usersFeature.selectError);

  ngOnInit(): void {
    this.store.dispatch(userActions.load());
  }

  protected filter(emailQuery: string): void {
    this.store.dispatch(userActions.filter({ emailQuery }));
  }
}
