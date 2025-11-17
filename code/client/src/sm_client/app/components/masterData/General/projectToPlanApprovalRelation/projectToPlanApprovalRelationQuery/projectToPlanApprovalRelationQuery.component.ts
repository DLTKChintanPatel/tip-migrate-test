'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import { ProjectToPlanApprovalRelationQueryService } from './projectToPlanApprovalRelationQuery.service';
import {ProjectToPlanApprovalRelationDomain} from '../projectToPlanApprovalRelation.domain';
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import BaseComponentController from "../../../../baseComponent.controller";
import {GenericCodeMaintenanceQueryComponent} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {CODE_MAINTENANCE_TABS} from "src/sm_client/app/components/common/enums-angular";
import { GetContractRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getContractRequestDTO.model';
import * as lodash from 'lodash';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { ProjectFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { ContractFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'project-to-plan-approval-relation-query',
	templateUrl: './projectToPlanApprovalRelationQuery.html',
    standalone: true,
    imports: [
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        ProjectFindFormComponent,
        ContractFindFormComponent,
        LoginIdFindFormComponent,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
    ]
})
export class ProjectToPlanApprovalRelationQuery extends BaseComponentController implements OnInit, OnDestroy {
    projectToPlanApprovalRelationQueryService: ProjectToPlanApprovalRelationQueryService;
    vari: any[];
    domain: ProjectToPlanApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(ProjectFindFormComponent) projectFindFormComponent: ProjectFindFormComponent;
    @ViewChild(ContractFindFormComponent) contractFindFormComponent: ContractFindFormComponent;

    constructor(projectToPlanApprovalRelationQueryService: ProjectToPlanApprovalRelationQueryService, angularDataService: AngularDataService,
        projectToPlanApprovalRelationDomain: ProjectToPlanApprovalRelationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("projectToPlanApprovalRelationQuery", angularDataService, navigationService, projectToPlanApprovalRelationDomain, tipSharedService, router);

        this.projectToPlanApprovalRelationQueryService = projectToPlanApprovalRelationQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = projectToPlanApprovalRelationDomain;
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
        if (rows && rows.length > 0 && rows[0].project) {
            this.domain.queryData.project = rows[0].project;
        }
    }

    openContractFindForm() {
        this.contractFindFormComponent.showFindForm();
    }

    contractFindFormOkClicked(rows) {
        if (rows && rows.length > 0 && rows[0].contract) {
            this.domain.queryData.contract = rows[0].contract;
        }
    }

    openLoginIdForm() {
        this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormOkClicked(rows) {
        if (rows && rows.length > 0 && rows[0].loginId) {
            this.domain.queryData.loginId = rows[0].loginId;
        }
    }

    queryData(){
        let params: GetContractRequestDTO = {
            "project":        this.domain.queryData.project,
            "contract":       this.domain.queryData.contract,
            "priorityRating": this.domain.queryData.priorityRating,
            "loginId":        this.domain.queryData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "queryLbu":       this.domain.queryData.usingChildren
        };
        this.projectToPlanApprovalRelationQueryService.getContractProjectList(params)
            .subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = lodash.get(data, 'contractList', []);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);}
            });
    }

}
