'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
// import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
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
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("programToPlanApprovalRelation", tipSharedService.angularDataService, navigationService, programToPlanApprovalRelationDomain, tipSharedService);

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
