// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ProcessToCommonRelationListService } from './processToCommonRelationList.service';
import {ProcessToCommonRelationDomain, ProcessToCommonRelationDomainEventTypes} from '../processToCommonRelation.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../baseComponent.controller';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GProcessCode } from 'src/sm_client/app/common/dataservice/domain/gProcessCode.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'process-to-common-relation-list',
	templateUrl: './processToCommonRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class ProcessToCommonRelationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    processToCommonRelationListService: ProcessToCommonRelationListService;
    domain: ProcessToCommonRelationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GProcessCode> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(processToCommonRelationListService: ProcessToCommonRelationListService,
        processToCommonRelationDomain: ProcessToCommonRelationDomain,  tipSharedService: TipSharedService) {
        super("processToCommonRelationList", tipSharedService.angularDataService, tipSharedService.navigationService, processToCommonRelationDomain, tipSharedService);

        this.processToCommonRelationListService = processToCommonRelationListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_TO_COMMON_RELATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_TO_COMMON_RELATION_GRID_GENERIC_NAME;

        this.domain = processToCommonRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GProcessCode, ProcessToCommonRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.processToCommonRelationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
