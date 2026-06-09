import { ChangeDetectorRef, Component, OnInit, signal } from "@angular/core";
import { PricingService } from "../../core/services/pricing.service";
import { PricingGridComponent } from "../pricing-grid/pricing-grid.component";
import { SearchComponent } from "../search/search.component";
import { UploadComponent } from "../upload/upload.component";
import { MatIconModule } from "@angular/material/icon";
import { environment } from "../../../environments/environment.production";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    UploadComponent,
    SearchComponent,
    PricingGridComponent,
	MatIconModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})

export class DashboardComponent implements OnInit {

	pricingRecords = signal<any[]>([]);

	currentPage = 1;

	pageSize = environment.pageSize || 10;

	totalPages = 1;
	formValue = {};

	constructor(
		private pricingService: PricingService,private cdr: ChangeDetectorRef
	) { }

	ngOnInit() {
		this.loadData();
	}

	loadData() {
		this.pricingService
			.getPricing(
				this.currentPage,
				this.pageSize,
				this.formValue
			)
			.subscribe({
				next: (response) => {
					this.pricingRecords.set(
						response.records
					);
					this.totalPages =
						Math.ceil(response.totalCount/this.pageSize);
				},

				error: (err) => {
					console.error(err);
				}
			});
	}

	onUploadSuccess(event: any) {
		this.loadData();
	}

	nextPage() {
		this.currentPage++;
		this.loadData();
	}

	previousPage() {
		if (this.currentPage > 1) {
			this.currentPage--;
			this.loadData();
		}
	}

	onSearchLoad(event: any) {
		this.formValue = event;
		this.loadData();
	}
}