// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {ProjectToProgramRelationService} from './projectToProgramRelation.service';
import {ProjectToProgramRelationDomain} from './projectToProgramRelation.domain';
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import BaseComponentController from "../../../../baseComponent.controller";
import DataService from "../../../../../common/dataservice/dataService";
import {GenericCodeMaintenanceHeaderButtonRowComponent} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { ProjectToProgramRelationCommonController } from './projectToProgramRelationCommon.controller';


@Component({
	selector: 'project-to-program-relation',
    templateUrl: './projectToProgramRelation.html'
  })
export class ProjectToProgramRelation extends ProjectToProgramRelationCommonController implements OnInit, OnDestroy{
    projectToProgramRelationService: ProjectToProgramRelationService;
    dataService: DataService;
    vari: any[];
    domain: ProjectToProgramRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(projectToProgramRelationService: ProjectToProgramRelationService, dataService: DataService,
        projectToProgramRelationDomain: ProjectToProgramRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("projectToProgramRelation", projectToProgramRelationService, dataService, messageDialogBoxService, uiRouter, projectToProgramRelationDomain, tipSharedService);

        this.domain = projectToProgramRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.projectToProgramRelationService = projectToProgramRelationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.getProjectData(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }


}
