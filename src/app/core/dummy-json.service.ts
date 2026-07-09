import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import {
  CartsResponse,
  ProductsResponse,
  UsersResponse
} from './dummy-json.models';

@Injectable({ providedIn: 'root' })
export class DummyJsonService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://dummyjson.com';

  // These methods keep API details outside NgRx effects.
  getProducts() {
    return this.http.get<ProductsResponse>(`${this.baseUrl}/products?limit=12`);
  }

  getCarts() {
    return this.http.get<CartsResponse>(`${this.baseUrl}/carts?limit=20`);
  }

  getUsers() {
    return this.http.get<UsersResponse>(`${this.baseUrl}/users?limit=10`);
  }
}
