// LINT_TAG 333A08A1D6C935BFAA45DBF61AC8DD582B69693127F72AD6D851BBDA070B6C5F
'use strict';

import { Component, Input, OnInit } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { AcPwadmin } from "src/sm_client/app/common/dataservice/domain/acPwadmin.model";
import { CmRecord } from "src/sm_client/app/common/dataservice/domain/cmRecord.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { AccessControlModuleService } from "./accessControlModule.service";

export type acPwadminBooleanKeys = 'alwApprScheduleRecPurge';

export interface acPwadminExtended extends Omit<AcPwadmin, acPwadminBooleanKeys> {
   alwApprScheduleRecPurge?: boolean | string;
}


@Component({
    selector: 'access-control-module',
    templateUrl: './accessControlModule.html'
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
    dataService: AngularDataService;

    constructor(accessControlModuleService: AccessControlModuleService, 
        angularDataService: AngularDataService) {
        
        this.name = 'accessControlModule';
        this.accessControlModuleService = accessControlModuleService;
        //this.scope = $scope;
        this.dataService = angularDataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }

    

    initializeData(): void {
        let params = {
            "securityGroup": this.parantScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit": this.userData.businessUnit,
            //"moduleType": this.parantScope.currentSelectedModule
            "moduleType": "AC"
        };

        /*
        let self = this;
        this.dataService.getModuleSetupData(params).subscribe(result => {
            let data = result.data;
            if (data) {
                data.acPwadmin.alwApprScheduleRecPurge = data.acPwadmin.alwApprScheduleRecPurge == 'T' ? true : false;
                self.accessControl = data.acPwadmin;
            }
        });
        */

        this.accessControlModuleService.getModuleSetupData(params).subscribe(data =>{
            if(!data.message){
                //data.acPwadmin.alwApprScheduleRecPurge = data.acPwadmin.alwApprScheduleRecPurge == 'T' ? true : false;
                this.accessControl = data["acPwadmin"];
                this.accessControl.alwApprScheduleRecPurge = data.acPwadmin.alwApprScheduleRecPurge == 'T' ? true : false;
            }
        });
    }

    performUpdate(): void {
        this.accessControl.alwApprScheduleRecPurge = this.accessControl.alwApprScheduleRecPurge == true ? 'T' : 'F';
        let params = {
            "acPwadmin": this.accessControl
        };

        /*
        this.dataService.saveOrUpdateAccessControlModule(params).subscribe(result => {
            let data = result["data"];
            if (data && data.acPwadmin) {
                //angular.element('#accessControlModule').modal('hide');
                showModal("#accessControlModule");
            }
        });
        */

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

    openAccessControlModule(param): void {
        //angular.element("#accessControlModule").modal("show");
        this.parantScope = param;
        showModal("#accessControlModule");
        this.initializeData();
    }
}
