import {
  Injectable,
  inject
} from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PricingService {

  private http =
    inject(HttpClient);

  getPricing(
    page: number,
    pageSize: number,
    filters?: any
  ) {

    return this.http.get<any>(
      'http://localhost:3000/api/pricing',
      {
        params: {
          page,
          pageSize,
          ...filters
        }
      }
    );
  }

  updatePricing(
    id: string,
    payload: any
  ) {
    return this.http.put(
      `http://localhost:3000/api/pricing/${id}`,
      payload
    );
  }
}