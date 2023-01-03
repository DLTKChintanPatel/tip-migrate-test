'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { RepairOrderListService } from './repairOrderList.service';
import {RepairOrderDomain, RepairOrderDomainEventTypes} from '../repairOrder.domain';
import {UIRouter} from '@uirouter/angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CodeMaintenanceGridInfo } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { RepairOrderCommonController } from '../repairOrderCommon.controller';
import { GRepairOrders } from 'src/sm_client/app/common/dataservice/domain/gRepairOrders.model';

@Component({
	selector: 'repair-order-list',
	templateUrl: './repairOrderList.html'
  })
export class RepairOrderList extends RepairOrderCommonController implements OnInit, OnDestroy, AfterViewInit {
    repairOrderListService: RepairOrderListService;
    domain: RepairOrderDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GRepairOrders> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(repairOrderListService: RepairOrderListService, dataService: DataService,
        repairOrderDomain: RepairOrderDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("repairOrderList", dataService, uiRouter, repairOrderDomain, tipSharedService);

        this.repairOrderListService = repairOrderListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_REPAIR_ORDER_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_REPAIR_ORDER_LIST_GRID_GENERIC_NAME;

        this.domain = repairOrderDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GRepairOrders, RepairOrderDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.repairOrderListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
