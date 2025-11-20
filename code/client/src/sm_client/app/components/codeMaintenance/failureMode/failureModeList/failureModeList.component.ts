'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FailureModeListService } from './failureModeList.service';
import {FailureModeDomain, FailureModeDomainEventTypes} from '../failureMode.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { FmeFailureMode } from 'src/sm_client/app/common/dataservice/domain/fmeFailureMode.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'failure-mode-list',
	templateUrl: './failureModeList.html',
    standalone: true,
    imports: [CommonModule, GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class FailureModeList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    failureModeListService: FailureModeListService;
    domain: FailureModeDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<FmeFailureMode> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(failureModeListService: FailureModeListService, angularDataService: AngularDataService,
        failureModeDomain: FailureModeDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("failureModeList", angularDataService, navigationService, failureModeDomain, tipSharedService, router);

        this.failureModeListService = failureModeListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.FAILURE_MODE_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FAILURE_MODE_LIST_GENERIC_NAME;

        this.domain = failureModeDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<FmeFailureMode, FailureModeDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.failureModeListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
