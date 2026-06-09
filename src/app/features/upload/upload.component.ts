import { Component, inject } from '@angular/core';
import { UploadService } from '../../core/services/upload.service';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './upload.component.html'
})
export class UploadComponent {
  private uploadService =
    inject(UploadService);
  file!: File;

  onFileSelected(event: Event) {
    const input =
      event.target as HTMLInputElement;
    if (input.files?.length) {
      this.file = input.files[0];
    }
  }

  upload() {
    this.uploadService
      .upload(this.file)
      .subscribe({
        next: () =>
          alert('Upload Successful')
      });
  }
}