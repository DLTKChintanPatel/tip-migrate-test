'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GProgramCode } from 'src/sm_client/app/common/dataservice/domain/gProgramCode.model';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ProgramToPlanApprovalRelationDomain, ProgramToPlanApprovalRelationDomainEventTypes } from '../programToPlanApprovalRelation.domain';
import { ProgramToPlanApprovalRelationService } from '../programToPlanApprovalRelation.service';
import { ProgramToPlanApprovalRelationCommonController } from '../programToPlanApprovalRelationCommon.controller';
import { ProgramToPlanApprovalRelationListService } from './programToPlanApprovalRelationList.service';

@Component({
	selector: 'program-to-plan-approval-relation-list',
	templateUrl: './programToPlanApprovalRelationList.html'
  })
export class ProgramToPlanApprovalRelationList extends ProgramToPlanApprovalRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    programToPlanApprovalRelationListService: ProgramToPlanApprovalRelationListService;
    domain: ProgramToPlanApprovalRelationDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GProgramCode> = {};
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(programToPlanApprovalRelationListService: ProgramToPlanApprovalRelationListService, dataService: DataService,
        programToPlanApprovalRelationDomain: ProgramToPlanApprovalRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService, programToPlanApprovalRelationService: ProgramToPlanApprovalRelationService) {
        super("programToPlanApprovalRelationList", programToPlanApprovalRelationService, dataService, messageDialogBoxService,
            uiRouter, programToPlanApprovalRelationDomain, tipSharedService);

        this.programToPlanApprovalRelationListService = programToPlanApprovalRelationListService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROGRAM_TO_PLAN_APPROVAL_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROGRAM_TO_PLAN_APPROVAL_GRID_GENERIC_NAME;
        this.domain = programToPlanApprovalRelationDomain;
        this.dataService = dataService;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GProgramCode, ProgramToPlanApprovalRelationDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.programToPlanApprovalRelationListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
