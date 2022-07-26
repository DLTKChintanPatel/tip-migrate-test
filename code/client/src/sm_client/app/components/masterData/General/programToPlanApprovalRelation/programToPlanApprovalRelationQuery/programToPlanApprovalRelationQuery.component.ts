'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import { ProgramToPlanApprovalRelationQueryService } from './programToPlanApprovalRelationQuery.service';
import {ProgramToPlanApprovalRelationDomain} from '../programToPlanApprovalRelation.domain';
import { ProgramToPlanApprovalRelationCommonController } from '../programToPlanApprovalRelationCommon.controller';
import lodash from 'lodash';
import { ProgramToPlanApprovalRelationService } from '../programToPlanApprovalRelation.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { ProgramCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programCodeListRequestDTO.model';

@Component({
	selector: 'program-to-plan-approval-relation-query',
	templateUrl: './programToPlanApprovalRelationQuery.html'
  })
export class ProgramToPlanApprovalRelationQuery extends ProgramToPlanApprovalRelationCommonController implements OnInit, OnDestroy {
    programToPlanApprovalRelationQueryService: ProgramToPlanApprovalRelationQueryService;
    dataService: DataService;
    vari: any[];
    domain: ProgramToPlanApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(ProgramFindFormComponent) programFindFormComponent: ProgramFindFormComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    constructor(programToPlanApprovalRelationQueryService: ProgramToPlanApprovalRelationQueryService, dataService: DataService, 
        programToPlanApprovalRelationDomain: ProgramToPlanApprovalRelationDomain, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, tipSharedService: TipSharedService, programToPlanApprovalRelationService: ProgramToPlanApprovalRelationService) {
        super("programToPlanApprovalRelationQuery", programToPlanApprovalRelationService, dataService, messageDialogBoxService, 
            uiRouter, programToPlanApprovalRelationDomain, tipSharedService);
        this.programToPlanApprovalRelationQueryService = programToPlanApprovalRelationQueryService;
        this.dataService = dataService;
        this.domain = programToPlanApprovalRelationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getQueryData() {
        let params: ProgramCodeListRequestDTO = {
            "programCode":  this.domain.queryData.programCode,
            "programDesc":  this.domain.queryData.programDesc,
            "rStatus":      'A',
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.domain.queryData.loginId,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.programToPlanApprovalRelationQueryService.getProgramCodeList(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = lodash.get(data, 'programCodes', []);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    openProgramFindForm() {
        this.programFindFormComponent.showFindForm();
    }

    programFindFormOkClicked(rows: ProgramFindFormEvent) {
        this.domain.queryData.programCode = rows[0].programCode;
    }

    openLoginIdForm() {
        this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormOkClicked(rows: LoginIdFindFormEvent) {
        this.domain.queryData.loginId = rows[0].loginId;
    }
}
