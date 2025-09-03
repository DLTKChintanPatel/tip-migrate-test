'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { ProgramToPlanApprovalRelationDomain } from "./programToPlanApprovalRelation.domain";
@Component({
    selector: 'program-to-plan-approval-relation',
    templateUrl: './programToPlanApprovalRelation.html',
    standalone: false
})
export class ProgramToPlanApprovalRelation extends BaseComponentController implements OnInit, OnDestroy{
    vari: any[];
    domain: ProgramToPlanApprovalRelationDomain;

    constructor(programToPlanApprovalRelationDomain: ProgramToPlanApprovalRelationDomain,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("programToPlanApprovalRelation", tipSharedService.angularDataService, uiRouter, programToPlanApprovalRelationDomain, tipSharedService);

        this.domain = programToPlanApprovalRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
