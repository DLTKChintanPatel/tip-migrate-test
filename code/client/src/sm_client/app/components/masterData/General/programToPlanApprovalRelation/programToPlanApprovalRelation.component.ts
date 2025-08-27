'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
// import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { ProgramToPlanApprovalRelationDomain } from "./programToPlanApprovalRelation.domain";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
	selector: 'program-to-plan-approval-relation',
    templateUrl: './programToPlanApprovalRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        CodeMaintenanceComponent,
        CodeMaintenanceHeaderButtonRowComponent,
        CodeMaintenanceTabsComponent
    ]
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
