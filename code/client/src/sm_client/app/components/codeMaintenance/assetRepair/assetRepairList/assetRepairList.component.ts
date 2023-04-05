// LINT_TAG 7BAF5B72BDF4B3ED116FF1B6A5E8084701175C6654B82B02394447E5A7256DC9
'use strict';
import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import BaseComponentController from '../../../baseComponent.controller';
import { AssetRepairListService } from './assetRepairList.service';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick, getAllSortOptions } from '../../../grid/grid.controller';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import {AssetRepairDomain, AssetRepairDomainEventTypes} from '../assetRepair.domain';
import {UIRouter} from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { AssetRepairResponseDTO } from '../../../../common/dataservice/dto/assetRepairResponseDTO.model';
import {CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX} from '../../../common/enums-angular';

@Component({
	selector: 'asset-repair-list',
	templateUrl: './assetRepairList.html'
})

export class AssetRepairList  extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    assetRepairListService: AssetRepairListService;
    domain: AssetRepairDomain;
    angularDataService: AngularDataService;
    vari: any[];
    firstLoad: boolean;
    gridInfo: CodeMaintenanceGridInfo<AssetRepairResponseDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;    
    
    constructor(assetRepairListService: AssetRepairListService, angularDataService: AngularDataService, assetRepairDomain: AssetRepairDomain, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("assetRepairList", angularDataService, uiRouter, assetRepairDomain, tipSharedService);
        
        this.assetRepairListService = assetRepairListService;
        this.domain = assetRepairDomain;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.ASSET_REPAIR_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ASSET_REPAIR_LIST_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<AssetRepairResponseDTO, AssetRepairDomainEventTypes>(this.gridInfo, 
            this.angularDataService, 
            this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.assetRepairListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
