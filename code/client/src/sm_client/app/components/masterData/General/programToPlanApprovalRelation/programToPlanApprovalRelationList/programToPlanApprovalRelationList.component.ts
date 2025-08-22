'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
// MIGRATION: UI-Router removed, using NavigationService
import { NavigationService } from '../../../../../services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GProgramCode } from 'src/sm_client/app/common/dataservice/domain/gProgramCode.model';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ProgramToPlanApprovalRelationDomain, ProgramToPlanApprovalRelationDomainEventTypes } from '../programToPlanApprovalRelation.domain';
import { ProgramToPlanApprovalRelationListService } from './programToPlanApprovalRelationList.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'program-to-plan-approval-relation-list',
	templateUrl: './programToPlanApprovalRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class ProgramToPlanApprovalRelationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    programToPlanApprovalRelationListService: ProgramToPlanApprovalRelationListService;
    domain: ProgramToPlanApprovalRelationDomain;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GProgramCode> = {};
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(programToPlanApprovalRelationListService: ProgramToPlanApprovalRelationListService, angularDataService: AngularDataService,
        programToPlanApprovalRelationDomain: ProgramToPlanApprovalRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("programToPlanApprovalRelationList", angularDataService, navigationService, programToPlanApprovalRelationDomain, tipSharedService);

        this.programToPlanApprovalRelationListService = programToPlanApprovalRelationListService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROGRAM_TO_PLAN_APPROVAL_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROGRAM_TO_PLAN_APPROVAL_GRID_GENERIC_NAME;
        this.domain = programToPlanApprovalRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GProgramCode, ProgramToPlanApprovalRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.programToPlanApprovalRelationListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
