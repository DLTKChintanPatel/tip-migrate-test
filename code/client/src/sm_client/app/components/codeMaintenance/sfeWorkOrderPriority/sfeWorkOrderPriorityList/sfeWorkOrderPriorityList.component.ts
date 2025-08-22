// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SfeWorkOrderPriorityListService } from './sfeWorkOrderPriorityList.service';
import {SfeWorkOrderPriorityDomain, SfeWorkOrderPriorityDomainEventTypes} from '../sfeWorkOrderPriority.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { SfeWorkOrderPriority } from 'src/sm_client/app/common/dataservice/domain/SfeWorkOrderPriority.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'sfe-work-order-priority-list',
	templateUrl: './sfeWorkOrderPriorityList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class SfeWorkOrderPriorityList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    sfeWorkOrderPriorityListService: SfeWorkOrderPriorityListService;
    domain: SfeWorkOrderPriorityDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<SfeWorkOrderPriority> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(sfeWorkOrderPriorityListService: SfeWorkOrderPriorityListService, angularDataService: AngularDataService,
        sfeWorkOrderPriorityDomain: SfeWorkOrderPriorityDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("sfeWorkOrderPriorityList", angularDataService, navigationService, sfeWorkOrderPriorityDomain, tipSharedService);

        this.sfeWorkOrderPriorityListService = sfeWorkOrderPriorityListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_WORK_ORDER_PRIORITY_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_WORK_ORDER_PRIORITY_GRID_GENERIC_NAME;

        this.domain = sfeWorkOrderPriorityDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<SfeWorkOrderPriority, SfeWorkOrderPriorityDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.sfeWorkOrderPriorityListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
