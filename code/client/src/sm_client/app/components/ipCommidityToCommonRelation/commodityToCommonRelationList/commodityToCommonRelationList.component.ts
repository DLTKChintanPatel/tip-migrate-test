// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CommodityToCommonRelationDomainEventTypes, IpCommodityToCommonRelationDomain } from '../commodityToCommonRelation.domain';
import { CommodityToCommonListService } from './commodityToCommonRelationList.service';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/gCommCode.model';
import { IpCommodityToCommonRelationController } from '../ipCommodityToCommonRelationController';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'commodity-to-common-relation-list',
	templateUrl: './commodityToCommonRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ],
    
  })
export class CommodityToCommonList extends IpCommodityToCommonRelationController implements OnInit, OnDestroy, AfterViewInit {
    commodityToCommonListService: CommodityToCommonListService;
    domain: IpCommodityToCommonRelationDomain;
    angularDataService: AngularDataService;
    gridInfo: CodeMaintenanceGridInfo<GCommCode> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(commodityToCommonListService: CommodityToCommonListService, angularDataService: AngularDataService,
        commodityToCommonDomain: IpCommodityToCommonRelationDomain, 
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("commodityToCommonList", null, angularDataService, navigationService, commodityToCommonDomain, tipSharedService);

        this.commodityToCommonListService = commodityToCommonListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMODITY_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMODITY_LIST_GENERIC_NAME;

        this.domain = commodityToCommonDomain;
        this.angularDataService = angularDataService;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GCommCode, CommodityToCommonRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.commodityToCommonListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
