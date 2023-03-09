// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ViewDpmResultsListService } from './viewDpmResultsList.service';
import {ViewDpmResultsDomain, ViewDpmResultsDomainEventTypes} from '../viewDpmResults.domain';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { ViewDpmResultsResponse } from 'src/sm_client/app/common/dataservice/dto/viewDpmResultsResponse.model';

@Component({
	selector: 'view-dpm-results-list',
	templateUrl: './viewDpmResultsList.html'
  })
export class ViewDpmResultsList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    viewDpmResultsListService: ViewDpmResultsListService;
    domain: ViewDpmResultsDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<ViewDpmResultsResponse> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(viewDpmResultsListService: ViewDpmResultsListService, 
            viewDpmResultsDomain: ViewDpmResultsDomain, tipSharedService: TipSharedService) {
        super("viewDpmResultsList", tipSharedService.dataService, tipSharedService.uiRouter, viewDpmResultsDomain, tipSharedService);

        this.viewDpmResultsListService = viewDpmResultsListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.VIEW_DPM_RESULTS_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.VIEW_DPM_RESULTS_GRID_GENERIC_NAME;

        this.domain = viewDpmResultsDomain;
        this.dataService = tipSharedService.dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<ViewDpmResultsResponse, ViewDpmResultsDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.viewDpmResultsListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
