'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { ProgramToPlanApprovalRelationDomain } from "./programToPlanApprovalRelation.domain";
@Component({
	selector: 'program-to-plan-approval-relation',
    templateUrl: './programToPlanApprovalRelation.html'
  })
export class ProgramToPlanApprovalRelation extends BaseComponentController implements OnInit, OnDestroy{
    vari: any[];
    domain: ProgramToPlanApprovalRelationDomain;

    constructor(programToPlanApprovalRelationDomain: ProgramToPlanApprovalRelationDomain,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("programToPlanApprovalRelation", tipSharedService.dataService, uiRouter, programToPlanApprovalRelationDomain, tipSharedService);

        this.domain = programToPlanApprovalRelationDomain;
        this.dataService = tipSharedService.angularDataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
