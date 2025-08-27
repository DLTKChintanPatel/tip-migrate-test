import { AfterViewInit, Component, Input, Output, SimpleChanges, ViewChild } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GridComponent, TipGridDxTemplates } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { FindFormGridInfo } from '../findForm.types';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { FindFormService } from '../findForm.service';

@Component({
	selector: 'find-form-grid',
	templateUrl: './findFormGrid.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ]
})
export class FindFormGridComponent implements AfterViewInit {
    @Input() lang: any;
    @Input() multiSelect: boolean = false;
    @Input() gridInfo: FindFormGridInfo<any>;
    @Input() templates?: TipGridDxTemplates[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @Input() gridContainer?: string;
    @Input() gridGenericName?: string;
    angularDataService: AngularDataService;
    gridHelper: GridHelper;
    findFormService: FindFormService;
    
    constructor(angularDataService: AngularDataService, findFormService: FindFormService) {
      this.angularDataService = angularDataService;
      this.findFormService = findFormService;
    }

    ngAfterViewInit(): void {
      if(this.gridContainer && this.gridGenericName) {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, this.getGridInstance());
        this.setGridConfigSateStoring();
      }

      if (this.dataGrid) {
        this.findFormService.setGridInstance(this.dataGrid);
      }
      this.findFormService.setGridInfo(this.gridInfo);
    }
    
    ngOnChanges(changes: SimpleChanges) {
      if (changes.multiSelect && this.dataGrid && !changes.multiSelect.isFirstChange()) {
        this.dataGrid.getGridInstance().option( 'selection.mode', changes.multiSelect.currentValue ? 'multiple' : 'single');
        this.dataGrid.getGridInstance().option( 'selection.showCheckBoxesMode', changes.multiSelect.currentValue ? 'always' : 'none');
        this.dataGrid.getGridInstance().option('selection.allowSelectAll', changes.multiSelect.currentValue ? true : false);
        this.dataGrid.getGridInstance().refresh();
      }
    }

    getGridInstance() {
      	return this.dataGrid.getGridInstance();
    }

    getSelectedRows() {
    	return this.dataGrid.getGridInstance().getSelectedRowsData();
    }

    setGridConfigSateStoring() {
		if (this.gridInfo.gridConfig.paging.enabled) {
			this.gridInfo.gridConfig.stateStoring = this.gridHelper.initGridStateStoringForPagination();
		} else {
			this.gridInfo.gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
		}
    }
}// Missing CommonModule export
