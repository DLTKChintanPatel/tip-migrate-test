// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit, Input } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import {UIRouter} from '@uirouter/angular';

import {DOMAIN_EVENT_TYPES} from '../../../../components/common/enums-angular';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import { GenericCodeMaintenanceCommonController } from '../genericCodeMaintenanceCommon.controller';
import { CodeMaintenanceGridInfo } from '../genericCodeMaintenance.types';

@Component({
	selector: 'tip-code-maintenance-list',
	templateUrl: './genericCodeMaintenanceList.html'
  })
export class GenericCodeMaintenanceListComponent extends GenericCodeMaintenanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    @Input() domain: any = {};
	@Input() lang: any;
    @Input() gridInfo: CodeMaintenanceGridInfo<any> = {};

    gridData: any[];
    gridDataSource: TipGridDataSource<any>;
    gridHelper: GridHelper;
    dataService: DataService;
    uiRouter: UIRouter;
    
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(dataService: DataService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("countryCodeList", dataService, uiRouter, rootScope);

        this.gridData = [];
        this.uiRouter = uiRouter;
        this.dataService = dataService;
    }
    
    ngOnInit(): void {
        super.onInit(this.domain);
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.changeSelectedRow();
        });
    }
    
    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.gridData = this.domain.originalGridData;
        } else {
            this.gridData = [];
        }
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }
}
