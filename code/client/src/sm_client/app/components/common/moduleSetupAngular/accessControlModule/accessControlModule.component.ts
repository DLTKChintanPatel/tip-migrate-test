// LINT_TAG 333A08A1D6C935BFAA45DBF61AC8DD582B69693127F72AD6D851BBDA070B6C5F
'use strict';

import { Component, Input, OnInit } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AcPwadmin } from "src/sm_client/app/common/dataservice/domain/acPwadmin.model";
import { CmRecord } from "src/sm_client/app/common/dataservice/domain/cmRecord.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { AccessControlModuleService } from "./accessControlModule.service";

@Component({
    selector: 'access-control-module',
    templateUrl: './accessControlModule.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})
export class AccessControlModuleComponent {
    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    accessControl: acPwadminExtended;
    name: string;
    parantScope: any;
    accessControlModuleService: AccessControlModuleService;
    angularDataService: AngularDataService;
    securityGroup: string;
    selectedModule: string;

    constructor(accessControlModuleService: AccessControlModuleService, 
        angularDataService: AngularDataService) {      
        this.name = 'accessControlModule';
        this.accessControlModuleService = accessControlModuleService;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }

    initializeData(): void {
        let params = {
            "securityGroup": this.securityGroup,
            "businessUnit": this.userData.businessUnit,
             "moduleType":this.selectedModule
        };
        this.accessControlModuleService.getModuleSetupData(params).subscribe(data =>{
            if(!data.message){
                this.accessControl = data.acPwadmin;
                this.accessControl.alwApprScheduleRecPurge = data.acPwadmin.alwApprScheduleRecPurge == 'T' ? true : false;
            }
        });
    }

    performUpdate(): void {
        this.accessControl.alwApprScheduleRecPurge = this.accessControl.alwApprScheduleRecPurge == true ? 'T' : 'F';
        let params = {
            "acPwadmin": this.accessControl
        };
        this.accessControlModuleService.saveOrUpdateAccessControlModule(params)
        .subscribe(data=>{
            if(data){
                hideModal("#accessControlModule");
            }
        });
    }

    configureSchemaChanged(): void {
        this.accessControl.alwApplyView = 'F';
        this.accessControl.alwPreviewViewResults = 'F';
    }

    openAccessControlModule(securityGroup: string, selectedModule: string): void {
        this.securityGroup = securityGroup;
        this.selectedModule = selectedModule;
        showModal("#accessControlModule");
        this.initializeData();
    }
}

export type acPwadminBooleanKeys = 'alwApprScheduleRecPurge' | 'alwFullOrLimitedLoginEdit' ;
export interface acPwadminExtended extends Omit<AcPwadmin, acPwadminBooleanKeys> {
   alwApprScheduleRecPurge?: boolean | string;
   alwFullOrLimitedLoginEdit?: number;
}

