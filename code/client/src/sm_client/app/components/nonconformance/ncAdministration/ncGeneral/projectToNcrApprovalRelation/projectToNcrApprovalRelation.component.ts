'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';import {ProjectToNcrApprovalRelationService} from './projectToNcrApprovalRelation.service';
import {ProjectToNcrApprovalRelationDomain} from './projectToNcrApprovalRelation.domain';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
	selector: 'project-to-ncr-approval-relation',
    templateUrl: './projectToNcrApprovalRelation.html',
    standalone: true,
    imports: [
    CommonModule,
    FormsModule,
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent
  ],
    
  })
export class ProjectToNcrApprovalRelation extends BaseComponentController implements OnInit, OnDestroy{
    projectToNcrApprovalRelationService: ProjectToNcrApprovalRelationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ProjectToNcrApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(projectToNcrApprovalRelationService: ProjectToNcrApprovalRelationService,
        projectToNcrApprovalRelationDomain: ProjectToNcrApprovalRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super("projectToNcrApprovalRelation", tipSharedService.angularDataService, tipSharedService.navigationService, projectToNcrApprovalRelationDomain, tipSharedService, router);

        this.domain = projectToNcrApprovalRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.projectToNcrApprovalRelationService = projectToNcrApprovalRelationService;
        this.vari = this.angularDataService.returnLanguage();
        // Removed UI-Router reference - replaced with NavigationService
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
