// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {ProjectToNcrApprovalRelationService} from './projectToNcrApprovalRelation.service';
import {ProjectToNcrApprovalRelationDomain} from './projectToNcrApprovalRelation.domain';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';

@Component({
	selector: 'project-to-ncr-approval-relation',
    templateUrl: './projectToNcrApprovalRelation.html'
  })
export class ProjectToNcrApprovalRelation extends BaseComponentController implements OnInit, OnDestroy{
    projectToNcrApprovalRelationService: ProjectToNcrApprovalRelationService;
    dataService: DataService;
    vari: any[];
    domain: ProjectToNcrApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(projectToNcrApprovalRelationService: ProjectToNcrApprovalRelationService,
        projectToNcrApprovalRelationDomain: ProjectToNcrApprovalRelationDomain, tipSharedService: TipSharedService) {
        super("projectToNcrApprovalRelation", tipSharedService.dataService, tipSharedService.uiRouter, projectToNcrApprovalRelationDomain, tipSharedService);

        this.domain = projectToNcrApprovalRelationDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.projectToNcrApprovalRelationService = projectToNcrApprovalRelationService;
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
}
