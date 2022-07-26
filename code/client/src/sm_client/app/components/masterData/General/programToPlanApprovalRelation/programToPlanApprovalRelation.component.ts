'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DOMAIN_EVENT_TYPES } from "../../../common/enums-angular";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { ProgramToPlanApprovalRelationDomain } from "./programToPlanApprovalRelation.domain";
import { ProgramToPlanApprovalRelationService } from "./programToPlanApprovalRelation.service";
import { ProgramToPlanApprovalRelationCommonController } from "./programToPlanApprovalRelationCommon.controller";

@Component({
	selector: 'program-to-plan-approval-relation',
    templateUrl: './programToPlanApprovalRelation.html'
  })
export class ProgramToPlanApprovalRelation extends ProgramToPlanApprovalRelationCommonController implements OnInit, OnDestroy{
    dataService: DataService;
    vari: any[];
    domain: ProgramToPlanApprovalRelationDomain;

    constructor(programToPlanApprovalRelationService: ProgramToPlanApprovalRelationService, dataService: DataService,
        programToPlanApprovalRelationDomain: ProgramToPlanApprovalRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("programToPlanApprovalRelation", programToPlanApprovalRelationService, dataService, messageDialogBoxService, uiRouter, programToPlanApprovalRelationDomain, tipSharedService);

        this.domain = programToPlanApprovalRelationDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.getProgramCodeRelData(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
