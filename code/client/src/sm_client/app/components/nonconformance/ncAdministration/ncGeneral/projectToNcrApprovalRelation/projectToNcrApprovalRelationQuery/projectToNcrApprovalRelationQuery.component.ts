// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

// TODO: Fix hlog import - import $log from "hlog";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ProjectToNcrApprovalRelationQueryService } from './projectToNcrApprovalRelationQuery.service';
import {ProjectToNcrApprovalRelationDomain} from '../projectToNcrApprovalRelation.domain';
import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import * as lodash from 'lodash';
import { ProjectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/projectListRequestDTO.model';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'project-to-ncr-approval-relation-query',
	templateUrl: './projectToNcrApprovalRelationQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    FormsModule,
    CommonModule,
        TipCodeMaintenanceQueryButtonRowComponent,        GenericCodeMaintenanceQueryButtonRowComponent,    GenericCodeMaintenanceQueryComponent,
    ProjectFindFormComponent
  ],
    
  })
export class ProjectToNcrApprovalRelationQuery extends BaseComponentController implements OnInit, OnDestroy {
    projectToNcrApprovalRelationQueryService: ProjectToNcrApprovalRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ProjectToNcrApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    
    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindForm.componentSetter(element);
    }
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(projectToNcrApprovalRelationQueryService: ProjectToNcrApprovalRelationQueryService, 
            projectToNcrApprovalRelationDomain: ProjectToNcrApprovalRelationDomain, tipSharedService: TipSharedService) {
        super("projectToNcrApprovalRelationQuery", tipSharedService.angularDataService, tipSharedService.navigationService, projectToNcrApprovalRelationDomain, tipSharedService);
        
        this.projectToNcrApprovalRelationQueryService = projectToNcrApprovalRelationQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = projectToNcrApprovalRelationDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        let params : ProjectListRequestDTO = {
            "businessUnit":   this.userData.businessUnit,
            "project":        this.domain.queryData.project ? this.domain.queryData.project.toUpperCase() : "",
            "contract":       this.domain.queryData.contract ? this.domain.queryData.contract : "",
            "priorityRating": this.domain.queryData.priorityRating ? this.domain.queryData.priorityRating : "",
            "queryLbu":       this.domain.queryData.usingChildren
        };
        this.projectToNcrApprovalRelationQueryService.getNCProjectList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('ProjectList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = lodash.get(data, 'projectList', []);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
        });
    }
    
    openProjectFindForm() {
        this.projectFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    projectFindFormGridClickOK(selectedRows: ProjectFindFormEvent) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.queryData.project = selectedRows[0].project;
            this.domain.queryData.contract = selectedRows[0].contract;
            this.domain.queryData.priorityRating = selectedRows[0].priorityRating;
        }
    }

}
