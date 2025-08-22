// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MassDocReassignmentQueryService } from './massDocReassignmentQuery.service';
import {MassDocReassignmentDomain} from '../massDocReassignment.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../../../components/common/enums-angular';
import BaseComponentController from '../../../../../baseComponent.controller';
import * as lodash from 'lodash';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { MassDocReassignQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/massDocReassignQueryRequestDTO.model';
import { FindFormLoginIdDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';
import { TipLoginIdFindFormModule } from 'src/sm_client/app/components/tipBasicComponents/tip-login-id-find-form/tip-login-id-find-form.module';

@Component({
	selector: 'mass-doc-reassignment-query',
	templateUrl: './massDocReassignmentQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule,
        TipLoginIdFindFormModule
    ],
    
  })
export class MassDocReassignmentQuery extends BaseComponentController implements OnInit, OnDestroy {
    massDocReassignmentQueryService: MassDocReassignmentQueryService;
    angularDataService: AngularDataService;
    vari: any[];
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
        massDocReassignmentDomain: MassDocReassignmentDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("massDocReassignmentQuery", angularDataService, navigationService, massDocReassignmentDomain, tipSharedService);
        
        this.massDocReassignmentQueryService = massDocReassignmentQueryService;
        this.angularDataService = angularDataService;
        this.domain = massDocReassignmentDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.moduleListForAssignedTo = [
            { "value": 'AM', "text": this.vari[0].AM_MULTI_SELECT },
            { "value": 'APQ', "text": this.vari[0].APQ_MULTI_SELECT },
            { "value": 'CA', "text": this.vari[0].CA_MULTI_SELECT },
            { "value": 'CH', "text": this.vari[0].CH_MULTI_SELECT },
            { "value": 'CM', "text": this.vari[0].CM_MULTI_SELECT },
            { "value": 'DM', "text": this.vari[0].DM_MULTI_SELECT },
            { "value": 'FME', "text": this.vari[0].FME_MULTI_SELECT },
            { "value": 'NC', "text": this.vari[0].NC_MULTI_SELECT },
            { "value": 'RSK', "text": this.vari[0].RSK_MULTI_SELECT }
        ];
        this.moduleListForAuthor = [
            { "value": 'APQ', "text": this.vari[0].APQ_MULTI_SELECT },
            { "value": 'CA', "text": this.vari[0].CA_MULTI_SELECT },
            { "value": 'CH', "text": this.vari[0].CH_MULTI_SELECT },
            { "value": 'CM', "text": this.vari[0].CM_MULTI_SELECT },
            { "value": 'DM', "text": this.vari[0].DM_MULTI_SELECT },
            { "value": 'FME', "text": this.vari[0].FME_MULTI_SELECT },
            { "value": 'NC', "text": this.vari[0].NC_MULTI_SELECT },
            { "value": 'RSK', "text": this.vari[0].RSK_MULTI_SELECT }
        ];
        this.moduleListForSupervisor = lodash.cloneDeep(this.moduleListForAssignedTo);

        /** First entering this component */
        if(!tipSharedService.stateInfoService.getPreviousState().includes('massdocreassignment')) {
            this.initializeVariables();
        }
    }

    initializeVariables() {
        this.domain.queryData.selectionLabel = this.vari[0].CLEAR;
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
            this.warningMessage = this.vari[0].SELECT_AT_LEASE_ONE_MODULE;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }

    openAssignedToFindForm() {
        if (this.domain.queryData.queryBy == 'ASSIGNED') {
            this.reassigneeFindForm.showPersonApprovalFindForm();
        }
    }
    
    approvalGroupFindFormGridClickOK(data) {
        if (data) {
            this.domain.queryData.assignedTo = data;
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
        if (this.domain.queryData.selectionLabel == this.vari[0].CLEAR) {
            this.domain.queryData.selectionLabel = this.vari[0].ALL_OPEN;
            this.domain.queryData.moduleList = [];
        } else {
            this.domain.queryData.selectionLabel = this.vari[0].CLEAR;
            this.domain.queryData.moduleList = lodash.clone(this.domain.queryData.moduleListLocal);
        }
    }

}
