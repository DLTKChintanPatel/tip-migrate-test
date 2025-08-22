// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AmProcessToCommonRelationListService } from './amProcessToCommonRelationList.service';
import {AmProcessToCommonRelationDomain, ProcessToCommonRelationDomainEventTypes} from '../amProcessToCommonRelation.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GProcessCode } from 'src/sm_client/app/common/dataservice/domain/GProcessCode.model';
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { CodeMaintenanceGridInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import BaseComponentController from "../../../baseComponent.controller";
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'process-to-common-relation-list',
	templateUrl: './amProcessToCommonRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class ProcessToCommonRelationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    processToCommonRelationListService: AmProcessToCommonRelationListService;
    domain: AmProcessToCommonRelationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GProcessCode> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(processToCommonRelationListService: AmProcessToCommonRelationListService, angularDataService: AngularDataService,
                processToCommonRelationDomain: AmProcessToCommonRelationDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("processToCommonRelationList", angularDataService, navigationService, processToCommonRelationDomain, tipSharedService);

        this.processToCommonRelationListService = processToCommonRelationListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_TO_COMMON_RELATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_TO_COMMON_RELATION_GRID_GENERIC_NAME;

        this.domain = processToCommonRelationDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GProcessCode, ProcessToCommonRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.processToCommonRelationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
