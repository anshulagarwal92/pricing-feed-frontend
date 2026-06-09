import { ChangeDetectorRef, Component, OnInit, signal } from "@angular/core";
import { PricingService } from "../../core/services/pricing.service";
import { PricingGridComponent } from "../pricing-grid/pricing-grid.component";
import { SearchComponent } from "../search/search.component";
import { UploadComponent } from "../upload/upload.component";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    UploadComponent,
    SearchComponent,
    PricingGridComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})

export class DashboardComponent implements OnInit {

	pricingRecords = signal<any[]>([]);

	currentPage = 1;

	pageSize = 5;

	totalPages = 1;
	formValue = {};

	constructor(
		private pricingService: PricingService,private cdr: ChangeDetectorRef
	) { }

	ngOnInit() {console.log('Dashboard Init');
		this.loadData();
	}

	loadData() {
		console.log('Load Data Called');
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