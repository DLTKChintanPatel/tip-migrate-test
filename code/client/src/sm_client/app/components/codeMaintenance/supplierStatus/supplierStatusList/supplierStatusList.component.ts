// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import {Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit, ElementRef, TemplateRef} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SupplierStatusListService } from './supplierStatusList.service';
import {SupplierStatusDomain, SupplierStatusDomainEventTypes} from '../supplierStatus.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { SrValidStatus } from 'src/sm_client/app/common/dataservice/domain/SrValidStatus.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'supplier-status-list',
	templateUrl: './supplierStatusList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class SupplierStatusList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    supplierStatusListService: SupplierStatusListService;
    domain: SupplierStatusDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<SrValidStatus> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(supplierStatusListService: SupplierStatusListService, angularDataService: AngularDataService,
        supplierStatusDomain: SupplierStatusDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("supplierStatusList", angularDataService, navigationService, supplierStatusDomain, tipSharedService);

        this.supplierStatusListService = supplierStatusListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_STATUS_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_STATUS_GRID_GENERIC_NAME;

        this.domain = supplierStatusDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;

    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<SrValidStatus, SupplierStatusDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.supplierStatusListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
        this.gridInfo.gridConfig.onCellPrepared =  (e) => {
            if (e.rowType == "data" && e.column.dataField == "statusCode") {
                e.cellElement.classList.add('tip-blue-background');
            }
        };
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
