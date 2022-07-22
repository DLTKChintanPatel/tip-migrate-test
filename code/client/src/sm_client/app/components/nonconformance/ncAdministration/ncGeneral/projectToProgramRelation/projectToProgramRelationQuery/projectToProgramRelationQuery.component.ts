// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import { ProjectToProgramRelationQueryService } from './projectToProgramRelationQuery.service';
import {ProjectToProgramRelationDomain} from '../projectToProgramRelation.domain';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import BaseComponentController from "../../../../../baseComponent.controller";
import {GenericCodeMaintenanceQueryComponent} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import DataService from "../../../../../../common/dataservice/dataService";
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from "../../../../../common/enums-angular";
import { ProjectToProgramRelationCommonController } from '../projectToProgramRelationCommon.controller';
import { ProjectToProgramRelationService } from '../projectToProgramRelation.service';
import { ProjectFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import lodash from 'lodash';
import $log from 'hlog'


@Component({
	selector: 'project-to-program-relation-query',
	templateUrl: './projectToProgramRelationQuery.html'
  })
export class ProjectToProgramRelationQuery extends ProjectToProgramRelationCommonController implements OnInit, OnDestroy {
    projectToProgramRelationQueryService: ProjectToProgramRelationQueryService;
    dataService: DataService;
    vari: any[];
    domain: ProjectToProgramRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;


    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(ProjectFindFormComponent) projectFindFormComponent: ProjectFindFormComponent;

    constructor(projectToProgramRelationQueryService: ProjectToProgramRelationQueryService, dataService: DataService, projectToProgramRelationService: ProjectToProgramRelationService,
        projectToProgramRelationDomain: ProjectToProgramRelationDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("projectToProgramRelationQuery", projectToProgramRelationService, dataService, messageDialogBoxService, uiRouter, projectToProgramRelationDomain, tipSharedService);

        this.projectToProgramRelationQueryService = projectToProgramRelationQueryService;
        this.dataService = dataService;
        this.domain = projectToProgramRelationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openProjectFindForm() {
        this.projectFindFormComponent.showFindForm();
    }

    projectFindFormOkClicked(rows) {
        this.domain.queryData.project = rows[0].project;
        this.domain.queryData.contract = rows[0].contract;
        this.domain.queryData.priorityRating = rows[0].priorityRating;
    }

    queryData(){
        let params = {
            "businessUnit": this.userData.businessUnit,
            "project":      this.domain.queryData.project ? lodash.toUpper(this.domain.queryData.project) : "",
            "projectDesc":  this.domain.queryData.projectDesc ? this.domain.queryData.projectDesc : "",
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.projectToProgramRelationQueryService.getNCProjectList(params)
            .subscribe(data => {
                $log.info('ProjectList: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = lodash.get(data, 'projectList', []);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

}
