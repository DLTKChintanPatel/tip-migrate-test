'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CommodityCodeListService } from './commodityCodeList.service';
import {CommodityCodeDomain, CommodityCodeDomainEventTypes} from '../commodityCode.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/GCommCode.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'commodity-code-list',
	templateUrl: './commodityCodeList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class CommodityCodeList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    commodityCodeListService: CommodityCodeListService;
    domain: CommodityCodeDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GCommCode> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(commodityCodeListService: CommodityCodeListService, angularDataService: AngularDataService,
        commodityCodeDomain: CommodityCodeDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("commodityCodeList", angularDataService, navigationService, commodityCodeDomain, tipSharedService, router);

        this.commodityCodeListService = commodityCodeListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.COMMODITY_CODE_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.COMMODITY_CODE_LIST_GRID_GENERIC_NAME;

        this.domain = commodityCodeDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GCommCode, CommodityCodeDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.commodityCodeListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
