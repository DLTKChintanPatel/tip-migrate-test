// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {GridComponent, TipGridDxTemplates} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { DOMAIN_EVENT_TYPES } from '../../../../components/common/enums-angular';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GenericCodeMaintenanceCommonController } from '../genericCodeMaintenanceCommon.controller';
import { CodeMaintenanceGridInfo } from '../genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';

@Component({
	selector: 'tip-code-maintenance-list',
	templateUrl: './genericCodeMaintenanceList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],  })
export class GenericCodeMaintenanceListComponent extends GenericCodeMaintenanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    @Input() domain: CodeMaintenanceDomainInterface<any, any>;
	@Input() lang: Map<string, string>;
    @Input() gridInfo: CodeMaintenanceGridInfo<any> = {};
    @Input() templates?: TipGridDxTemplates[];

    gridDataSource: TipGridDataSource<any>;
    gridHelper: GridHelper;
    angularDataService: AngularDataService;
    
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("genericList", angularDataService, navigationService, tipSharedService);

        this.angularDataService = angularDataService;
    }
    
    ngOnInit(): void {
        super.onInit(this.domain);

        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.changeSelectedRow();
        });
    }
    
    ngAfterViewInit() {
        this.domain.setDataGrid(this.dataGrid);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.getDataGrid().getGridInstance();
        dataGrid.selectRows([this.domain.getCurrentSelectedRecord()], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.getCurrentRecordIndex(), this.domain.getCurrentSelectedRecord());
    }
}
