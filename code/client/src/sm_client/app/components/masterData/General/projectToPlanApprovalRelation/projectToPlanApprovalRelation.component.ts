// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {ProjectToPlanApprovalRelationService} from './projectToPlanApprovalRelation.service';
import {ProjectToPlanApprovalRelationDomain} from './projectToPlanApprovalRelation.domain';
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import BaseComponentController from "../../../baseComponent.controller";
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from "../../../common/enums-angular";
import DataService from "../../../../common/dataservice/dataService";
import {GenericCodeMaintenanceHeaderButtonRowComponent} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";


@Component({
	selector: 'project-to-plan-approval-relation',
    templateUrl: './projectToPlanApprovalRelation.html'
  })
export class ProjectToPlanApprovalRelation extends BaseComponentController implements OnInit, OnDestroy{
    projectToPlanApprovalRelationService: ProjectToPlanApprovalRelationService;
    dataService: DataService;
    vari: any[];
    domain: ProjectToPlanApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(projectToPlanApprovalRelationService: ProjectToPlanApprovalRelationService, dataService: DataService,
        projectToPlanApprovalRelationDomain: ProjectToPlanApprovalRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("projectToPlanApprovalRelation", dataService, uiRouter, projectToPlanApprovalRelationDomain, tipSharedService);

        this.domain = projectToPlanApprovalRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.projectToPlanApprovalRelationService = projectToPlanApprovalRelationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}
