import {
	Component,
	inject,
	Input
} from '@angular/core';
import {
	ColDef
} from 'ag-grid-community';
import {
	AgGridAngular
} from 'ag-grid-angular';
import { PricingService } from '../../core/services/pricing.service';

@Component({
	selector: 'app-pricing-grid',
	standalone: true,
	imports: [AgGridAngular],
	templateUrl: './pricing-grid.component.html',
	styleUrls: ['./pricing-grid.component.scss']
})
export class PricingGridComponent {

	@Input()
	rowData: any[] = [];
	editedRows = new Set<string>();
	columnDefs: ColDef[] = [
		{
			headerName: 'Store ID',
			field: 'storeId'
		},
		{
			headerName: 'SKU',
			field: 'sku'
		},
		{
			headerName: 'Product Name',
			field: 'productName',
			editable: true
		},
		{
			headerName: 'Price',
			field: 'price',
			editable: true
		},
		{
			headerName: 'Pricing Date',
			field: 'pricingDate'
		},
		{
			headerName: 'Actions',
			cellRenderer: (params: any) => {
	
				const button =
					document.createElement('button');
	
				button.innerText = 'Save';
	
				button.disabled =
					!this.editedRows.has(
						params.data._id
					);
	
				button.addEventListener(
					'click',
					() => {
	
						this.saveRow(
							params.data
						);
					}
				);
				return button;
	
			}
		}
	];

	private pricingService = inject(PricingService);
	defaultColDef: ColDef = {
			flex: 1,	
			editable: false,	
			sortable: false,	
			filter: false
	};

	onCellValueChanged(
    event: any
  ) {
    this.editedRows.add(
			event.data._id
		);
  }

	saveRow(
		row: any
	) {	
		this.pricingService
			.updatePricing(
				row._id,
				row
			)
			.subscribe({	
				next: () => {	
					alert(
						'Saved Successfully'
					);	
					this.editedRows.delete(
						row._id
					);	
				},	
				error: () => {	
					alert(
						'Save Failed'
					);	
				}
			});	
	}
}