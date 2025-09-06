'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AssetStatusListService } from './assetStatusList.service';
import {AssetStatusDomain, AssetStatusDomainEventTypes} from '../assetStatus.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { AssetStatusResponseDTO } from 'src/sm_client/app/common/dataservice/dto/AssetStatusResponseDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'asset-status-list',
	templateUrl: './assetStatusList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class AssetStatusList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    assetStatusListService: AssetStatusListService;
    domain: AssetStatusDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<AssetStatusResponseDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(assetStatusListService: AssetStatusListService, angularDataService: AngularDataService,
        assetStatusDomain: AssetStatusDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("assetStatusList", angularDataService, navigationService, assetStatusDomain, tipSharedService, router);

        this.assetStatusListService = assetStatusListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.ASSET_STATUS_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ASSET_STATUS_GRID_GENERIC_NAME;

        this.domain = assetStatusDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<AssetStatusResponseDTO, AssetStatusDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.assetStatusListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
