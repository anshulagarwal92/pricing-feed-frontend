import { Component, EventEmitter, inject, Output } from '@angular/core';
import { UploadService } from '../../core/services/upload.service';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './upload.component.html',
	styleUrls: ['./upload.component.scss']
})
export class UploadComponent {
  private uploadService =
    inject(UploadService);
  file!: File;
	@Output()
	uploadSuccess = new EventEmitter<any>();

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
        next: () =>{          
          this.uploadSuccess.emit();
          alert('Upload Successful')
        }
      });
  }
}