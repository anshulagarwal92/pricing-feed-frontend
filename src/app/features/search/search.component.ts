import { Component, EventEmitter, inject, Output } from '@angular/core';
import {
	FormBuilder,
	ReactiveFormsModule
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
	selector: 'app-search',
	standalone: true,
	imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule],
	templateUrl: './search.component.html',
	styleUrls: ['./search.component.scss']
})
export class SearchComponent {
	private fb = inject(FormBuilder);
	@Output()
	dataLoaded = new EventEmitter<any>();
	form = this.fb.group({
		search: ['']
	});

	search() {
		this.dataLoaded.emit(this.form.value);
	}
}