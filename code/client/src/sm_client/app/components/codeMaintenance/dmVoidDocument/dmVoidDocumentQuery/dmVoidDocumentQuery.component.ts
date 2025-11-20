'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DmVoidDocumentQueryService } from './dmVoidDocumentQuery.service';
import {DmVoidDocumentDomain} from '../dmVoidDocument.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { DmTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeListRequestDTO.model';

import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { DepartmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component';
import { DmNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dmNumberFindForm/dmNumberFindForm.component';
import { DmCategoryFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.component';
import { GEscalationDocumentQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gEscalationDocumentQueryRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'dm-void-document-query',
	templateUrl: './dmVoidDocumentQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    LoginIdFindFormModule,
    FormsModule,
    CommonModule,
    GenericCodeMaintenanceQueryComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    ReassigneeFindFormComponent,
    LoginIdFindFormComponent,
    DepartmentFindFormComponent,
    DmNumberFindFormComponent,
    DmCategoryFindFormComponent,
    TipAttributeDirectivesModule
  ]
  })
export class DmVoidDocumentQuery extends BaseComponentController implements OnInit, OnDestroy {
    dmVoidDocumentQueryService: DmVoidDocumentQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DmVoidDocumentDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    assigned: string;
    
    dmNumberMRUValues: string[];

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(ReassigneeFindFormComponent) reassigneeFindForm: ReassigneeFindFormComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindForm: LoginIdFindFormComponent;
    @ViewChild(DepartmentFindFormComponent) departmentFindForm: DepartmentFindFormComponent;
    @ViewChild(DmNumberFindFormComponent) dmNumberFindForm: DmNumberFindFormComponent;
    @ViewChild(DmCategoryFindFormComponent) dmCategoryFindForm: DmCategoryFindFormComponent;

    constructor(dmVoidDocumentQueryService: DmVoidDocumentQueryService, angularDataService: AngularDataService, 
        dmVoidDocumentDomain: DmVoidDocumentDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("dmVoidDocumentQuery", angularDataService, navigationService, dmVoidDocumentDomain, tipSharedService, router);
        
        this.dmVoidDocumentQueryService = dmVoidDocumentQueryService;
        this.angularDataService = angularDataService;
        this.domain = dmVoidDocumentDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.domain.queryData.selectedStatus = [ "WE", "WA", "WR" ];
        if (!this.domain.dmTypeList || this.domain.dmTypeList.length == 0) {
            this.getDmTypeList();
        }
        this.domain.toggleBtn = this.vari[0].CLEAR;
        this.domain.toggleBtn2 = this.vari[0].ALL_TYPE;
        this.domain.toggleBtns = [this.vari[0].CLEAR, this.vari[0].ALL_TYPE, this.vari[0].ALL_TYPE];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        if (this.domain.queryData.selectedStatus && this.domain.queryData.selectedStatus.length) {
            if (this.domain.queryData.dmsn) {
                this.angularDataService.addMRUEntry('dmNumberMRU', this.domain.queryData.dmsn);
            }
            let params : GEscalationDocumentQueryRequestDTO = {
                dmsn:                this.domain.queryData.dmsn ? this.domain.queryData.dmsn : null,
                docTitle:            this.domain.queryData.docTitle ? this.domain.queryData.docTitle : null,
                filename:            this.domain.queryData.filename ? this.domain.queryData.filename : null,
                dmCategory:          this.domain.queryData.dmCategory ? this.domain.queryData.dmCategory : null,
                deptNumber:          this.domain.queryData.deptNumber ? this.domain.queryData.deptNumber : null,
                docAuthor:           this.domain.queryData.docAuthor ? this.domain.queryData.docAuthor : null,
                owner:               this.domain.queryData.owner ? this.domain.queryData.owner : null,
                whoResp:             this.domain.queryData.whoResp ? this.domain.queryData.whoResp : null,
                documentIdentifier:  this.domain.queryData.documentIdentifier ? this.domain.queryData.documentIdentifier : null,
                businessUnit:        this.userData.businessUnit,
                dmStatusList:        this.domain.queryData.selectedStatus ? this.domain.queryData.selectedStatus : null,
                dmTypeList:          this.domain.queryData.selectedType ? this.domain.queryData.selectedType : [],
                supplierSiteCodeMap: this.userData.supplierSiteCodeMap
            };
            this.dmVoidDocumentQueryService.fetchDmVoidDocumentList(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('getDmVoidDocumentList: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.originalGridData = data?.dmDocumentList;
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = {};
                        this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    }
                });
        } else {
            this.warningMessage = this.vari[0].SELECT_AT_LEAST_ONE_STATUS;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }

    getDmTypeList() {
        let request : DmTypeListRequestDTO = {
            businessUnit: this.userData.businessUnit
        };
        this.dmVoidDocumentQueryService.getDmTypeList(request)
            .subscribe(data => {
                if (data?.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.dmTypeCodeList = data.dmTypeList;
                    this.domain.dmTypeList = data.dmTypeList.map(row => row.dmTypeCode);
                }
            });
    }

    selectAllOpenStatus() {
        if (!this.domain.allOpenStatusSelected) {
            this.domain.queryData.selectedStatus = [ "WE", "WA", "WR" ];
            this.domain.allOpenStatusSelected = true;
            this.domain.toggleBtn = this.vari[0].CLEAR;
        } else {
            this.domain.queryData.selectedStatus = [];
            this.domain.toggleBtn = this.vari[0].ALL_OPEN;
            this.domain.allOpenStatusSelected = false;
        }
    }

    selectAllOpenType() {
        if (!this.domain.allOpenTypeSelected) {
            this.domain.queryData.selectedType = this.domain.dmTypeList.slice();
            this.domain.allOpenTypeSelected = true;
            this.domain.toggleBtn2 = this.vari[0].CLEAR;
        } else {
            this.domain.queryData.selectedType = [];
            this.domain.toggleBtn2 = this.vari[0].ALL_TYPE;
            this.domain.allOpenTypeSelected = false;
        }
    }

    openDMNumberFindForm() {
        this.dmNumberFindForm.showFindForm();
    }

    dmNumberFindFormClickOk(data) {
        this.domain.queryData.dmsn = data[0].dmsn;
    }

    openReassignModal() {
        this.reassigneeFindForm.showPersonApprovalFindForm();
    }

    approvalGroupFindFormGridClickOK(data) {
        this.domain.queryData.whoResp = data;
    }

    openDMCategoryFindForm() {
        this.dmCategoryFindForm.showFindForm();
    }

    dmCategoryFindFormClickOk(data) {
        this.domain.queryData.dmCategory = data[0].dmCategory;
    }

    openDepartmentFindForm() {
        this.departmentFindForm.showFindForm();
    }

    departmentFindFormClickOk(data) {
        this.domain.queryData.deptNumber = data[0].deptNumber;
    }

    lookupAssignedTo(assigned) {
        this.assigned = assigned;
        this.loginIdFindForm.showFindForm();
    }

    loginIdFindFormClickOk(data) {
        if (this.assigned === 'docAuthor') {
            this.domain.queryData.docAuthor = data[0].loginId;
        } else if (this.assigned === 'owner') {
            this.domain.queryData.owner = data[0].loginId;
        }
    }

}
