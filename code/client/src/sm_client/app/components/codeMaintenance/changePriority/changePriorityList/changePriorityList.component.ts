'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ChangePriorityListService } from './changePriorityList.service';
import {ChangePriorityDomain, ChangePriorityDomainEventTypes} from '../changePriority.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import {CmChangePriority} from "src/sm_client/app/common/dataservice/domain/cmChangePriority.model";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'change-priority-list',
	templateUrl: './changePriorityList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class ChangePriorityList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    changePriorityListService: ChangePriorityListService;
    domain: ChangePriorityDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<CmChangePriority> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(changePriorityListService: ChangePriorityListService, angularDataService: AngularDataService,
        changePriorityDomain: ChangePriorityDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("changePriorityList", angularDataService, navigationService, changePriorityDomain, tipSharedService, router);

        this.changePriorityListService = changePriorityListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CHANGE_PRIORITY_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CHANGE_PRIORITY_GRID_GENERIC_NAME;

        this.domain = changePriorityDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<CmChangePriority, ChangePriorityDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.changePriorityListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
