'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiCommodityCodeListService } from './riCommodityCodeList.service';
import {CommodityToCommonCritDomain, CommodityToCommonCritDomainEventTypes} from '../commodityToCommonCrit.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';

import BaseComponentController from '../../../baseComponent.controller';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/GCommCode.model';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'commodity-to-common-crit-list',
	templateUrl: './riCommodityCodeList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class RiCommodityCodeList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    riCommodityCodeListService: RiCommodityCodeListService;
    domain: CommodityToCommonCritDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GCommCode> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(riCommodityCodeListService: RiCommodityCodeListService,
        commodityToCommonCritDomain: CommodityToCommonCritDomain, tipSharedService: TipSharedService, router: Router) {
        super("riCommodityCodeList", tipSharedService.angularDataService, tipSharedService.navigationService, commodityToCommonCritDomain, tipSharedService, router);

        this.riCommodityCodeListService = riCommodityCodeListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.COMMODITY_TO_COMMON_CRIT_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.COMMODITY_TO_COMMON_CRIT_GRID_GENERIC_NAME;

        this.domain = commodityToCommonCritDomain;
        this.angularDataService = tipSharedService.angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GCommCode, CommodityToCommonCritDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.riCommodityCodeListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
