// LINT_TAG AD627CD2B34C0575429DED864262C65EF7CBE9C03C1841E34ACCE37F557FEC73
'use strict';

import { Component, Input } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { MdPwadmin } from "src/sm_client/app/common/dataservice/domain/mdPwadmin.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { MasterDataModuleService } from "./masterDataModule.service";

export type mdPwadminBooleanKeys = 'allowApprovalOverride' |
    'alwAddRequirement' |
    'alwEditWorkOrder' |
    'mdPwadminPk';

export interface mdPwadminExtended extends Omit<MdPwadmin, mdPwadminBooleanKeys> {
    allowApprovalOverride?: boolean | string;
    alwAddRequirement?: boolean | string;
    alwEditWorkOrder?: boolean | string;
    mdPwadminPk?: boolean | string | number;
}

@Component({
    selector: 'master-data-module',
    templateUrl: './masterDataModule.html'
})

export class MasterDataModuleComponent {

    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    parentScope: any;
    dataService: AngularDataService;
    masterDataModuleService: MasterDataModuleService;
    accessControl: mdPwadminExtended;

    constructor(angularDataService: AngularDataService,
        masterDataModuleService: MasterDataModuleService) {
        this.name = 'masterDataModule';
        this.dataService = angularDataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }

    /*
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'masterDataModule';
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        currentScope = this;
    }
    */

    initializeData() {
        let params = {
            "securityGroup":this. parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit": this.userData.businessUnit,
            "moduleType": this.parentScope.domain.currentSelectedModule
        };

        /*
        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                // data.mdPwadmin.alwEditMfgPlan = data.mdPwadmin.alwEditMfgPlan == 'T' ? true : false;
                // data.mdPwadmin.alwPriorRlsPlan = data.mdPwadmin.alwPriorRlsPlan == 'T' ? true : false;
                // data.mdPwadmin.alwRmvHold = data.mdPwadmin.alwRmvHold == 'T' ? true : false;
                // data.mdPwadmin.alwAssocMfgPlan = data.mdPwadmin.alwAssocMfgPlan == 'T' ? true : false;
                data.mdPwadmin.alwAddRequirement = data.mdPwadmin.alwAddRequirement == 'T' ? true : false;
                data.mdPwadmin.allowApprovalOverride = data.mdPwadmin.allowApprovalOverride == 'T' ? true : false;
                data.mdPwadmin.alwEditWorkOrder = data.mdPwadmin.alwEditWorkOrder == 'T' ? true : false;
                self.accessControl = data.mdPwadmin;
            }
        });
        */

        this.masterDataModuleService.getModuleSetupDataForMD(params).subscribe(data => {
            if (data) {
                this.accessControl = data.mdPwadmin;
                this.accessControl.alwAddRequirement = data.mdPwadmin.alwAddRequirement == 'T' ? true : false;
                this.accessControl.allowApprovalOverride = data.mdPwadmin.allowApprovalOverride == 'T' ? true : false;
                this.accessControl.alwEditWorkOrder = data.mdPwadmin.alwEditWorkOrder == 'T' ? true : false;
                
            }
        });

    }

    performUpdate() {
        let request: mdPwadminExtended;
        // request.alwEditMfgPlan = this.accessControl.alwEditMfgPlan == true ? 'T' : 'F';
        // request.alwPriorRlsPlan = this.accessControl.alwPriorRlsPlan == true ? 'T' : 'F';
        // request.alwRmvHold = this.accessControl.alwRmvHold == true ? 'T' : 'F';
        // request.alwAssocMfgPlan = this.accessControl.alwAssocMfgPlan == true ? 'T' : 'F';
        request.alwAddRequirement = this.accessControl.alwAddRequirement == true ? 'T' : 'F';
        request.allowApprovalOverride = this.accessControl.allowApprovalOverride == true ? 'T' : 'F';
        request.alwEditWorkOrder = this.accessControl.alwEditWorkOrder == true ? 'T' : 'F';
        request.mdPwadminPk = this.accessControl.mdPwadminPk;

        let params = {
            "mdPwadmin": request,
            "securityGroup": this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit": this.userData.businessUnit
        };

        /*
        this.dataService.saveOrUpdatemasterDataModule(params).then(result => {
            let data = result.data;
            if (data && data.mdPwadmin) {
                angular.element('#masterDataModule').modal('hide');
            }
        });
        */
        
        this.masterDataModuleService.saveOrUpdatemasterDataModule(params)
            .subscribe(data => {
                if (data) {
                    hideModal("#masterDataModule");
                }
            });
    }

    openMasterDataModule(param) {
        this.parentScope = param;
        //angular.element("#masterDataModule").modal("show");
        showModal("#masterDataModule");
        this.initializeData();
    }
}

