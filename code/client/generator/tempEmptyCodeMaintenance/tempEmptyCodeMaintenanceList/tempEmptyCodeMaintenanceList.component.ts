// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TempEmptyCodeMaintenanceListService } from './tempEmptyCodeMaintenanceList.service';
import {TempEmptyCodeMaintenanceDomain, TempEmptyCodeMaintenanceDomainEventTypes} from '../tempEmptyCodeMaintenance.domain';
// MIGRATION: UI-Router replaced with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';

@Component({
	selector: 'temp-empty-code-maintenance-list',
	templateUrl: './tempEmptyCodeMaintenanceList.html'
  })
export class TempEmptyCodeMaintenanceList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    tempEmptyCodeMaintenanceListService: TempEmptyCodeMaintenanceListService;
    domain: TempEmptyCodeMaintenanceDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(tempEmptyCodeMaintenanceListService: TempEmptyCodeMaintenanceListService, 
            tempEmptyCodeMaintenanceDomain: TempEmptyCodeMaintenanceDomain, tipSharedService: TipSharedService) {
        super("tempEmptyCodeMaintenanceList", tipSharedService.angularDataService, tipSharedService.navigationService, tempEmptyCodeMaintenanceDomain, tipSharedService);

        this.tempEmptyCodeMaintenanceListService = tempEmptyCodeMaintenanceListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TEMP_EMPTY_CODE_MAINTENANCE_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TEMP_EMPTY_CODE_MAINTENANCE_GRID_GENERIC_NAME;

        this.domain = tempEmptyCodeMaintenanceDomain;
        this.angularDataService = tipSharedService.angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, TempEmptyCodeMaintenanceDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.tempEmptyCodeMaintenanceListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
