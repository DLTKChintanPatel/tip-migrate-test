'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild, NgZone } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MassDocReassignmentQueryService } from './massDocReassignmentQuery.service';
import {MassDocReassignmentDomain} from 'src/sm_client/app/components/accessControl/acAdministration/acGeneral/massDocReassignment/massDocReassignment.domain';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from 'src/sm_client/app/components/common/enums-angular';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import * as lodash from 'lodash';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { MassDocReassignQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/massDocReassignQueryRequestDTO.model';
import { FindFormLoginIdDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
	selector: 'mass-doc-reassignment-query',
	templateUrl: './massDocReassignmentQuery.html',
    standalone: true,
    imports: [
        LoginIdFindFormComponent,
        FormsModule,
        CommonModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        ReassigneeFindFormComponent
    ],
    
  })
export class MassDocReassignmentQuery extends BaseComponentController implements OnInit, OnDestroy {
    massDocReassignmentQueryService: MassDocReassignmentQueryService;
    angularDataService: AngularDataService;
    domain: MassDocReassignmentDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    
    moduleListForAssignedTo: any;
    moduleListForAuthor: any;
    moduleListForSupervisor: any;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(LoginIdFindFormComponent) assignedToFindForm: LoginIdFindFormComponent;
    @ViewChild(ReassigneeFindFormComponent) reassigneeFindForm: ReassigneeFindFormComponent;

    constructor(massDocReassignmentQueryService: MassDocReassignmentQueryService, angularDataService: AngularDataService,
        massDocReassignmentDomain: MassDocReassignmentDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router, private ngZone: NgZone) {
        super("massDocReassignmentQuery", angularDataService, navigationService, massDocReassignmentDomain, tipSharedService, router);
        
        this.massDocReassignmentQueryService = massDocReassignmentQueryService;
        this.angularDataService = angularDataService;
        this.domain = massDocReassignmentDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.moduleListForAssignedTo = [
            { "value": 'AM', "text": this.lang().AM_MULTI_SELECT },
            { "value": 'APQ', "text": this.lang().APQ_MULTI_SELECT },
            { "value": 'CA', "text": this.lang().CA_MULTI_SELECT },
            { "value": 'CH', "text": this.lang().CH_MULTI_SELECT },
            { "value": 'CM', "text": this.lang().CM_MULTI_SELECT },
            { "value": 'DM', "text": this.lang().DM_MULTI_SELECT },
            { "value": 'FME', "text": this.lang().FME_MULTI_SELECT },
            { "value": 'NC', "text": this.lang().NC_MULTI_SELECT },
            { "value": 'RSK', "text": this.lang().RSK_MULTI_SELECT }
        ];
        this.moduleListForAuthor = [
            { "value": 'APQ', "text": this.lang().APQ_MULTI_SELECT },
            { "value": 'CA', "text": this.lang().CA_MULTI_SELECT },
            { "value": 'CH', "text": this.lang().CH_MULTI_SELECT },
            { "value": 'CM', "text": this.lang().CM_MULTI_SELECT },
            { "value": 'DM', "text": this.lang().DM_MULTI_SELECT },
            { "value": 'FME', "text": this.lang().FME_MULTI_SELECT },
            { "value": 'NC', "text": this.lang().NC_MULTI_SELECT },
            { "value": 'RSK', "text": this.lang().RSK_MULTI_SELECT }
        ];
        this.moduleListForSupervisor = lodash.cloneDeep(this.moduleListForAssignedTo);

        /** First entering this component */
        if(!tipSharedService.stateInfoService.getPreviousState().includes('massdocreassignment')) {
            this.initializeVariables();
        }
    }

    initializeVariables() {
        this.domain.queryData.selectionLabel = this.lang().CLEAR;
        this.domain.queryData.queryBy = "ASSIGNED";
        this.domain.queryData.seqNumber = null;
        this.domain.queryData.assignedTo = "";
        this.domain.queryData.author = "";
        this.domain.queryData.supervisor = "";
        this.domain.queryData.moduleList = lodash.clone(this.moduleListForAssignedTo);
        this.domain.queryData.moduleListLocal = lodash.clone(this.moduleListForAssignedTo);
        this.domain.queryData.usingChildren = false;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "CLEAR_BUTTON_CLICKED", () => {
            this.initializeVariables();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        if (this.domain.queryData.moduleList && this.domain.queryData.moduleList.length > 0) {
            let params : MassDocReassignQueryRequestDTO = {
                businessUnit: this.userData.businessUnit,
                seqNumber:    this.domain.queryData.seqNumber,
                assignedTo:   this.domain.queryData.assignedTo,
                author:       this.domain.queryData.author,
                supervisor:   this.domain.queryData.supervisor,
                moduleList:   this.domain.queryData.moduleList.map(element => element.value),
                queryLbu:     this.domain.queryData.usingChildren,
                queryBy:      this.domain.queryData.queryBy
            };
            this.massDocReassignmentQueryService.getMassDocReassignmentQueryList(params).subscribe(data =>{
                if (data?.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data?.docList;
                    this.domain.currentSelectedRecord = {};
                    this.domain.newAssignedTo = "";
                    this.domain.newAuthor = "";
                    this.domain.newSupervisor = "";
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
        } else {
            this.warningMessage = this.lang().SELECT_AT_LEASE_ONE_MODULE;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }

    openAssignedToFindForm() {
        if (this.domain.queryData.queryBy == 'ASSIGNED') {
            this.reassigneeFindForm.showPersonApprovalFindForm();
        }
    }
    
    approvalGroupFindFormGridClickOK(data) {
        this.ngZone.run(() => {
            if (data) {
                this.domain.queryData.assignedTo = data;
            }
        });
    }

    onSeqNumberInput(event: Event): void {
        const input = event.target as HTMLInputElement;
        const cleaned = input.value.replace(/[^0-9]/g, '');
        if (input.value !== cleaned) {
            input.value = cleaned;
            this.domain.queryData.seqNumber = cleaned || null;
        }
    }

    openLoginIdFindFormModal() {
        this.assignedToFindForm.showFindForm();
    }

    loginIdFindFormGridClickOK(data: FindFormLoginIdDTO[]) {
        if (data && data[0].loginId) {
            if (this.domain.queryData.queryBy == 'AUTHOR') {
                this.domain.queryData.author = data[0].loginId;
            } else if (this.domain.queryData.queryBy == 'SUPERVISOR') {
                this.domain.queryData.supervisor = data[0].loginId;
            }
        }
    }

    queryByChanged() {
        if (this.domain.queryData.queryBy == "ASSIGNED") {
            this.domain.queryData.moduleListLocal = lodash.clone(this.moduleListForAssignedTo);
            this.domain.queryData.moduleList = lodash.clone(this.moduleListForAssignedTo);
            this.domain.newAuthor = "";
        } else if(this.domain.queryData.queryBy == 'AUTHOR') {
            this.domain.queryData.moduleListLocal = lodash.clone(this.moduleListForAuthor);
            this.domain.queryData.moduleList = lodash.clone(this.moduleListForAuthor);
            this.domain.newAssignedTo = "";
        } else {
            this.domain.queryData.moduleListLocal = lodash.clone(this.moduleListForSupervisor);
            this.domain.queryData.moduleList = lodash.clone(this.moduleListForSupervisor);
            this.domain.newSupervisor = "";
        }
    }

    selectionButtonClick() {
        if (this.domain.queryData.selectionLabel == this.lang().CLEAR) {
            this.domain.queryData.selectionLabel = this.lang().ALL_OPEN;
            this.domain.queryData.moduleList = [];
        } else {
            this.domain.queryData.selectionLabel = this.lang().CLEAR;
            this.domain.queryData.moduleList = lodash.clone(this.domain.queryData.moduleListLocal);
        }
    }

}
