// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ProjectToProgramRelationQueryService } from './projectToProgramRelationQuery.service';
import {ProjectToProgramRelationDomain} from '../projectToProgramRelation.domain';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import {GenericCodeMaintenanceQueryComponent} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from "src/sm_client/app/components/common/enums-angular";
import { ProjectToProgramRelationCommonController } from '../projectToProgramRelationCommon.controller';
import { ProjectToProgramRelationService } from '../projectToProgramRelation.service';
import { ProjectFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import * as lodash from 'lodash';
import $log from 'hlog'
import { ProjectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/projectListRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'project-to-program-relation-query',
	templateUrl: './projectToProgramRelationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ],
    
  })
export class ProjectToProgramRelationQuery extends ProjectToProgramRelationCommonController implements OnInit, OnDestroy {
    projectToProgramRelationQueryService: ProjectToProgramRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ProjectToProgramRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(ProjectFindFormComponent) projectFindFormComponent: ProjectFindFormComponent;

    constructor(projectToProgramRelationQueryService: ProjectToProgramRelationQueryService, angularDataService: AngularDataService, projectToProgramRelationService: ProjectToProgramRelationService,
        projectToProgramRelationDomain: ProjectToProgramRelationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("projectToProgramRelationQuery", projectToProgramRelationService, angularDataService, messageDialogBoxService, navigationService, projectToProgramRelationDomain, tipSharedService);

        this.projectToProgramRelationQueryService = projectToProgramRelationQueryService;
        this.angularDataService = angularDataService;
        this.domain = projectToProgramRelationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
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
    }

    queryData(){
        let params: ProjectListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "project":      this.domain.queryData.project ? lodash.toUpper(this.domain.queryData.project) : "",
            "projectDesc":  this.domain.queryData.projectDesc ? this.domain.queryData.projectDesc : "",
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.projectToProgramRelationQueryService.getNCProjectList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('ProjectList: ', data);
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
