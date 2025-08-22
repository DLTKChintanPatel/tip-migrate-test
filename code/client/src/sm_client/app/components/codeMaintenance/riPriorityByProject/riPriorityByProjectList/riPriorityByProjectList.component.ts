// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiPriorityByProjectListService } from './riPriorityByProjectList.service';
import {RiPriorityByProjectDomain, RiPriorityByProjectDomainEventTypes} from '../riPriorityByProject.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { RiPriorityWithNamesDTO } from 'src/sm_client/app/common/dataservice/dto/riPriorityWithNamesDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'ri-priority-by-project-list',
	templateUrl: './riPriorityByProjectList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class RiPriorityByProjectList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    riPriorityByProjectListService: RiPriorityByProjectListService;
    domain: RiPriorityByProjectDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<RiPriorityWithNamesDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(riPriorityByProjectListService: RiPriorityByProjectListService, angularDataService: AngularDataService,
        riPriorityByProjectDomain: RiPriorityByProjectDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("riPriorityByProjectList", angularDataService, navigationService, riPriorityByProjectDomain, tipSharedService);

        this.riPriorityByProjectListService = riPriorityByProjectListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_PRIORITY_BY_PROJECT_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_PRIORITY_BY_PROJECT_GRID_GENERIC_NAME;

        this.domain = riPriorityByProjectDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<RiPriorityWithNamesDTO, RiPriorityByProjectDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.riPriorityByProjectListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
