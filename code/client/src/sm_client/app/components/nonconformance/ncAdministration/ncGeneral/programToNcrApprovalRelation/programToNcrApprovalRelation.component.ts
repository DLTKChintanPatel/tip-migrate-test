// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {ProgramToNcrApprovalRelationService} from './programToNcrApprovalRelation.service';
import {ProgramToNcrApprovalRelationDomain} from './programToNcrApprovalRelation.domain';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { MessageDialogBoxAngularService } from 'src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';


@Component({
	selector: 'program-to-ncr-approval-relation',
    templateUrl: './programToNcrApprovalRelation.html'
  })
export class ProgramToNcrApprovalRelation extends BaseComponentController implements OnInit, OnDestroy{
    programToNcrApprovalRelationService: ProgramToNcrApprovalRelationService;
    dataService: DataService;
    vari: any[];
    domain: ProgramToNcrApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(programToNcrApprovalRelationService: ProgramToNcrApprovalRelationService,
        programToNcrApprovalRelationDomain: ProgramToNcrApprovalRelationDomain, tipSharedService: TipSharedService) {
        super("programToNcrApprovalRelation", tipSharedService.dataService, tipSharedService.uiRouter, programToNcrApprovalRelationDomain, tipSharedService);

        this.domain = programToNcrApprovalRelationDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
        this.userData = this.dataService.getUser().getUserData();
        this.programToNcrApprovalRelationService = programToNcrApprovalRelationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = tipSharedService.uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PROGRAM_TO_NCR_APPROVAL_RELATION);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }
            

    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        // Add delete/reactivate logic here

        // Use following methods to remove row from grid and navigation
        this.headerButtonRowComponent.removeFromGrid();
        this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
    }

    // getProgramData(programData, onClick) {
    //     let params = {
    //         "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? programData.businessUnit : this.userData.businessUnit,
    //         "programCode":  programData.programCode,
    //         "queryLbu":     this.domain.usingChildren
    //     };
    //     this.programToNcrApprovalRelationService.getProgramNcrApprovalData(params)
    //         .subscribe(data => {
    //             $log.info('programNcrApprovalData: ', data);
    //             if (data.message) {
    //                 this.warningMessage = data.message;
    //                 this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
    //             } else {
    //                 if (data.programNcrApprovalData) {
    //                     this.domain.programCodeNcrApprovalData = data.programNcrApprovalData;
    //                 } else {
    //                     this.domain.programCodeNcrApprovalData = [];
    //                 }

    //                 if (onClick) {
    //                     this.navigateToResultRelTab();
    //                 } else {
    //                     this.Scope.$broadcast('PROGRAM_CODE_CHANGED');
    //                 }
    //             }
    //         });
    // }
}
