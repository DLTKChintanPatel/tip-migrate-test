'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import {ProjectToPlanApprovalRelationService} from './projectToPlanApprovalRelation.service';
import {ProjectToPlanApprovalRelationDomain} from './projectToPlanApprovalRelation.domain';
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import BaseComponentController from "../../../baseComponent.controller";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {GenericCodeMaintenanceHeaderButtonRowComponent} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
	selector: 'project-to-plan-approval-relation',
    templateUrl: './projectToPlanApprovalRelation.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ]
})
export class ProjectToPlanApprovalRelation extends BaseComponentController implements OnInit, OnDestroy{
    projectToPlanApprovalRelationService: ProjectToPlanApprovalRelationService;
    vari: any[];
    domain: ProjectToPlanApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(projectToPlanApprovalRelationService: ProjectToPlanApprovalRelationService, angularDataService: AngularDataService,
        projectToPlanApprovalRelationDomain: ProjectToPlanApprovalRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("projectToPlanApprovalRelation", angularDataService, navigationService, projectToPlanApprovalRelationDomain, tipSharedService, router);

        this.domain = projectToPlanApprovalRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.projectToPlanApprovalRelationService = projectToPlanApprovalRelationService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}
