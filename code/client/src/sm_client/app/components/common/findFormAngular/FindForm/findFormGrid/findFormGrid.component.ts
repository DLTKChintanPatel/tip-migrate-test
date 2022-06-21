import { Component, Input, Output, SimpleChanges, ViewChild } from '@angular/core';
import { GridComponent, TipGridDxTemplates } from '../../../../tipBasicComponents/grid/grid.component';
import { FindFormGridInfo } from '../findForm.types';

@Component({
	selector: 'find-form-grid',
	templateUrl: './findFormGrid.html'
})
export class FindFormGridComponent {
    @Input() lang: any;
    @Input() multiSelect: boolean = false;
    @Input() gridInfo: FindFormGridInfo<any>;
    @Input() templates?: TipGridDxTemplates[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    
    constructor() {
      
    }

    ngOnChanges(changes: SimpleChanges) {
		if (changes.multiSelect && this.dataGrid) {
			this.dataGrid.getGridInstance().option( 'selection.mode', changes.multiSelect.currentValue ? 'multiple' : 'single');
		}
    }

    getGridInstance() {
      	return this.dataGrid.getGridInstance();
    }

    getSelectedRows() {
    	return this.dataGrid.getGridInstance().getSelectedRowsData();
    }
}