import {
  Injectable,
  inject
} from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';
import { environment } from '../../../environments/environment.production';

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
      `${environment.apiUrl}/pricing`,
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
      `${environment.apiUrl}/pricing/${id}`,
      payload
    );
  }
}