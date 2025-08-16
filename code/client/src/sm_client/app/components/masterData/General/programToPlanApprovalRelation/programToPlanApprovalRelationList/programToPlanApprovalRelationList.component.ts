'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { GProgramCode } from '../../../../../common/dataservice/domain/gProgramCode.model';
import BaseComponentController from '../../../../baseComponent.controller';
import { CodeMaintenanceGridInfo } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../common/enums-angular';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import { ProgramToPlanApprovalRelationDomain, ProgramToPlanApprovalRelationDomainEventTypes } from '../programToPlanApprovalRelation.domain';
import { ProgramToPlanApprovalRelationListService } from './programToPlanApprovalRelationList.service';

@Component({
	selector: 'program-to-plan-approval-relation-list',
	templateUrl: './programToPlanApprovalRelationList.html',
    standalone: false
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
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("programToPlanApprovalRelationList", angularDataService, uiRouter, programToPlanApprovalRelationDomain, tipSharedService);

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
