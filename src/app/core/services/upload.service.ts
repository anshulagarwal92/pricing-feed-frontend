import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UploadService {

  private http = inject(HttpClient);

  upload(file: File) {

    const formData = new FormData();

    formData.append('file', file);

    return this.http.post(
      'http://localhost:3000/api/upload',
      formData
    );
  }
}