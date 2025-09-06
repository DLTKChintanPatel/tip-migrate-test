'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { ViewDpmResultsListService } from './viewDpmResultsList.service';
import {ViewDpmResultsDomain, ViewDpmResultsDomainEventTypes} from '../viewDpmResults.domain';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { ViewDpmResultsResponse } from 'src/sm_client/app/common/dataservice/dto/viewDpmResultsResponse.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'view-dpm-results-list',
	templateUrl: './viewDpmResultsList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class ViewDpmResultsList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    viewDpmResultsListService: ViewDpmResultsListService;
    domain: ViewDpmResultsDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<ViewDpmResultsResponse> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(viewDpmResultsListService: ViewDpmResultsListService, 
            viewDpmResultsDomain: ViewDpmResultsDomain, tipSharedService: TipSharedService, router: Router) {
        super("viewDpmResultsList", tipSharedService.angularDataService, tipSharedService.navigationService, viewDpmResultsDomain, tipSharedService, router);

        this.viewDpmResultsListService = viewDpmResultsListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.VIEW_DPM_RESULTS_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.VIEW_DPM_RESULTS_GRID_GENERIC_NAME;

        this.domain = viewDpmResultsDomain;
        this.angularDataService = tipSharedService.angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<ViewDpmResultsResponse, ViewDpmResultsDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.viewDpmResultsListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
