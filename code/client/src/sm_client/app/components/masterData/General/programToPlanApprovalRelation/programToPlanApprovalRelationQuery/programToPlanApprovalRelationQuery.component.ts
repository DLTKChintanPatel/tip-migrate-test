'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import { ProgramToPlanApprovalRelationQueryService } from './programToPlanApprovalRelationQuery.service';
import {ProgramToPlanApprovalRelationDomain} from '../programToPlanApprovalRelation.domain';
import lodash from 'lodash';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS } from '../../../../common/enums-angular';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { ProgramFindFormComponent, ProgramFindFormEvent } from '../../../../common/findFormAngular/programFindForm/programFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from '../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { ProgramCodeListRequestDTO } from '../../../../../common/dataservice/dto/programCodeListRequestDTO.model';
import BaseComponentController from '../../../../baseComponent.controller';

@Component({
	selector: 'program-to-plan-approval-relation-query',
	templateUrl: './programToPlanApprovalRelationQuery.html',
    standalone: false
})
export class ProgramToPlanApprovalRelationQuery extends BaseComponentController implements OnInit, OnDestroy {
    programToPlanApprovalRelationQueryService: ProgramToPlanApprovalRelationQueryService;
    vari: any[];
    domain: ProgramToPlanApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(ProgramFindFormComponent) programFindFormComponent: ProgramFindFormComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    constructor(programToPlanApprovalRelationQueryService: ProgramToPlanApprovalRelationQueryService, angularDataService: AngularDataService, 
        programToPlanApprovalRelationDomain: ProgramToPlanApprovalRelationDomain, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, tipSharedService: TipSharedService ) {
        super("programToPlanApprovalRelationQuery", angularDataService, uiRouter, programToPlanApprovalRelationDomain, tipSharedService);
        this.programToPlanApprovalRelationQueryService = programToPlanApprovalRelationQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = programToPlanApprovalRelationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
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
