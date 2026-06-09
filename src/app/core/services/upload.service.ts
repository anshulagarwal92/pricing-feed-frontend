import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment.production';

@Injectable({
  providedIn: 'root'
})
export class UploadService {

  private http = inject(HttpClient);

  upload(file: File) {

    const formData = new FormData();

    formData.append('file', file);

    return this.http.post(
      `${environment.apiUrl}/upload`,
      formData
    );
  }
}