// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { ChPersonOrApprovalGroupQueryService } from './chPersonOrApprovalGroupQuery.service';
import {ChPersonOrApprovalGroupDomain} from '../chPersonOrApprovalGroup.domain';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from '../../../common/findFormAngular/departmentFindForm/departmentFindForm.component';
import { GenericCodeMaintenanceQueryComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { ChPersonListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chPersonListRequestDTO.model';
import { ChApprovalGroupListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chApprovalGroupListRequestDTO.model';

@Component({
	selector: 'ch-person-or-approval-group-query',
	templateUrl: './chPersonOrApprovalGroupQuery.html'
  })
export class ChPersonOrApprovalGroupQuery extends BaseComponentController implements OnInit, OnDestroy {
    chPersonOrApprovalGroupQueryService: ChPersonOrApprovalGroupQueryService;
    vari: any[];
    domain: ChPersonOrApprovalGroupDomain;
    uiRouter: UIRouter;
    loginIdFindForm: LoginIdFindFormComponent;
    departmentFindForm: DepartmentFindFormComponent;
    findFormLoaded: { loginId: boolean, department: boolean } = { loginId: false, department: false }
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        if(element && this.findFormLoaded.loginId) {
            this.loginIdFindForm = element;
            this.openLoginIdFindForm();
        }
    }
    @ViewChild(DepartmentFindFormComponent) set departmentFindFormInit(element: DepartmentFindFormComponent) {
        if(element && this.findFormLoaded.loginId) {
            this.departmentFindForm = element;
            this.openDepartmentFindForm();
        }
    }

    constructor(chPersonOrApprovalGroupQueryService: ChPersonOrApprovalGroupQueryService, dataService: DataService, 
        chPersonOrApprovalGroupDomain: ChPersonOrApprovalGroupDomain, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("chPersonOrApprovalGroupQuery", dataService, uiRouter, chPersonOrApprovalGroupDomain, tipSharedService);
        
        this.chPersonOrApprovalGroupQueryService = chPersonOrApprovalGroupQueryService;
        this.domain = chPersonOrApprovalGroupDomain;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }


    getChPersonList() {
        const params : ChPersonListRequestDTO = {
            "loginid":      this.domain.queryData.person.loginId,
            "deptNum":      this.domain.queryData.person.deptNum,
            "firstname":    this.domain.queryData.person.firstName,
            "lastname":     this.domain.queryData.person.lastName,
            "orderBy":      this.domain.queryData.person.orderBy,
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.chPersonOrApprovalGroupQueryService.getChPersonList(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] || data.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.queriedScreen = this.domain.queryScreen;
                this.domain.setOriginalGridData(data.chPersonList);
                this.domain.setCurrentGridResults(data.chPersonList);
                this.domain.currentSelectedRecord = {};
                this.domain.currentRecordIndex = -1;
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    getChApprovalGroupList() {
        const params : ChApprovalGroupListRequestDTO = {
            "approvalGroup": this.domain.queryData.approvalGroup.approvalGroup,
            "description":   this.domain.queryData.approvalGroup.description,
            "businessUnit":  this.userData.businessUnit,
            "queryLbu":      this.domain.queryData.usingChildren
        };
        this.chPersonOrApprovalGroupQueryService.getChApprovalGroupList(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] || data.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.queriedScreen = this.domain.queryScreen;
                this.domain.setOriginalGridData(data.approvalGroupList);
                this.domain.setCurrentGridResults(data.approvalGroupList);
                this.domain.currentSelectedRecord = {};
                this.domain.currentRecordIndex = -1;
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    queryData(){
       if(this.domain.queryScreen === 'P') {
          this.getChPersonList();
       } else {
        this.getChApprovalGroupList();
       }
    }

    openLoginIdFindForm() {
        if(this.findFormLoaded.loginId == true) {
            this.loginIdFindForm.showFindForm();
        } else {
            this.findFormLoaded.loginId = true;
        }
       
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        if (rows && rows[0] && rows[0].loginId) {
            this.domain.queryData.person.loginId = rows[0].loginId;
        }
    }

    openDepartmentFindForm() {
        if(this.findFormLoaded.department == true) {
            this.departmentFindForm.showFindForm();
        } else {
            this.findFormLoaded.department = true;
        }
       
    }

    departmentFindFormGridClickOK(selectedRows: DepartmentFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].deptNumber) {
            this.domain.queryData.person.deptNum = selectedRows[0].deptNumber;
        }
    }

    dataChanged() {

    }

}
