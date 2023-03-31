// LINT_TAG 4760E87FF6FBF379DE5679D0F51010D380C1AF03AED91730AAFE6DA6A12DD8D7
'use strict';

import { Component, Input } from "@angular/core";
import lodash from "lodash";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CmPwadmin } from "src/sm_client/app/common/dataservice/domain/cmPwadmin.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { ChangeManagementModuleService } from "./changeManagementModule.service";

export type cmPwadminBooleanKeys = "modSpecificMotd" |
    "allowDocumentCreation" |
    "allowCaDocumentCreation" |
    "allowApprGroupAdd" |
    "apprOverride" |
    "alwReassign" |
    "alwReverseRevisionOther" |
    "alwReverseRevisionClose" |
    "allowProcNew" |
    "allowProcWp" |
    "allowProcWcl" |
    "allowSubscribeOwnLogin" |
    "allowSubscribeAllLogin" |
    "allowReassignEmailCc";

export interface cmPwadminExtended extends Omit<CmPwadmin, cmPwadminBooleanKeys> {
    allowDocumentCreation?: boolean | string;
    allowCaDocumentCreation?: boolean | string;
    allowApprGroupAdd?: boolean | string;
    apprOverride?: boolean | string;
    alwReassign?: boolean | string;
    alwReverseRevisionOther?: boolean | string;
    alwReverseRevisionClose?: boolean | string;
    allowProcNew?: boolean | string;
    allowProcWp?: boolean | string;
    allowProcWcl?: boolean | string;
    allowSubscribeOwnLogin?: boolean | string;
    allowSubscribeAllLogin?: boolean | string;
    allowReassignEmailCc?: boolean | string;
    modSpecificMotd?: boolean | string;
}

@Component({
    selector: 'change-management-module',
    templateUrl: './changeManagementModule.html'
})

export class ChangeManagementModuleComponent {

    @Input() lang: any;

    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    parantScope: any;
    dataService: AngularDataService;
    changeManagementModuleService: ChangeManagementModuleService;
    dataToConvert: string[];
    parentScope: any;
    changeManagement: cmPwadminExtended;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(changeManagementModuleService: ChangeManagementModuleService,
        angularDataService: AngularDataService,
        messageDialogBoxService: MessageDialogBoxService) {
        this.name = 'changeManagementModule';
        this.dataService = angularDataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }

        this.dataToConvert = [
            "modSpecificMotd",
            "allowDocumentCreation",
            "allowCaDocumentCreation",
            "allowApprGroupAdd",
            "apprOverride",
            "alwReassign",
            "alwReverseRevisionOther",
            "alwReverseRevisionClose",
            "allowProcNew",
            "allowProcWp",
            "allowProcWcl",
            "allowSubscribeOwnLogin",
            "allowSubscribeAllLogin",
            "allowReassignEmailCc"
        ];
    }



    /*
    constructor($scope, dataService, messageDialogBoxService) {
        this.name = 'changeManagementModule';
        this.dataService = dataService;
        this.scope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        currentScope = this;

        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }

        this.dataToConvert = [
            "modSpecificMotd",
            "allowDocumentCreation",
            "allowCaDocumentCreation",
            "allowApprGroupAdd",
            "apprOverride",
            "alwReassign",
            "alwReverseRevisionOther",
            "alwReverseRevisionClose",
            "allowProcNew",
            "allowProcWp",
            "allowProcWcl",
            "allowSubscribeOwnLogin",
            "allowSubscribeAllLogin",
            "allowReassignEmailCc"
        ];
    }
    */

    processDataFromResponse(data) {
        if (data && data.cmPwadmin) {
            //this.dataToConvert.forEach(x => data.cmPwadmin[x] = data.cmPwadmin[x] == "T");
            for(var element of this.dataToConvert){
                if(data.cmPwadmin[element] == "T"){
                    data.cmPwadmin[element] = true;
                }else{
                    data.cmPwadmin[element] = false;
                }
            }
        }
        return data;
    }

    processRequestForSave(changeManagement) {
        //this.dataToConvert.forEach(x => changeManagement[x] = changeManagement[x] ? "T" : "F");
        
        for(var element of this.dataToConvert){
            if(changeManagement[element] == "T"){
                changeManagement[element] = true;
            }else{
                changeManagement[element] = false;
            }
        }
        
        if (!changeManagement.securityGroup) {
            changeManagement.securityGroup = this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup;
        }
        if (!changeManagement.businessUnit) {
            changeManagement.businessUnit = this.userData.businessUnit;
        }
        return changeManagement;
    }

    initializeData() {

        let params = {
            "securityGroup": this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit": this.userData.businessUnit,
            //"moduleType":    parentScope.domain.currentSelectedModule
            "moduleType": "CM"
        };

        /*
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                if(data.message) {
                    this.messageDialogBoxService.show(this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
                } else {
                    data = this.processDataFromResponse(data);
                    this.changeManagement = data.cmPwadmin;
                    angular.element("#changeManagementModule").modal("show");
                }
            }
        });
        */

        this.changeManagementModuleService.getModuleSetupDataForCM(params).subscribe(data => {
            console.log('data: '+data);
            if (data) {
                if (data.message) {
                    this.messageDialogBoxService.show(this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
                } else {
                    data = this.processDataFromResponse(data);
                    this.changeManagement = data.cmPwadmin;
                    //angular.element("#changeManagementModule").modal("show");
                    showModal('#changeManagementModule');
                }
            }
        });


    }

    performUpdate() {
        let params = {
            "cmPwadmin": this.processRequestForSave(lodash.cloneDeep(this.changeManagement)),
            "businessUnit": this.userData.businessUnit
        };
        /*
        this.dataService.saveOrUpdateChangeManagementModule(params).then(result => {
            let data = result.data;
            if (data && data.cmPwadmin) {
                angular.element('#changeManagementModule').modal('hide');
            }
        });
        */
        this.changeManagementModuleService.saveOrUpdateChangeManagementModule(params)
            .subscribe(data => {
                if (data) {
                    hideModal('#changeManagementModule');
                }
            });
    }

    allowSubscribeAllLoginUpdated() {
        if (this.changeManagement) {
            this.changeManagement.allowSubscribeOwnLogin = this.changeManagement.allowSubscribeAllLogin ? false : this.changeManagement.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (this.changeManagement) {
            this.changeManagement.allowSubscribeAllLogin = this.changeManagement.allowSubscribeOwnLogin ? false : this.changeManagement.allowSubscribeAllLogin;
        }
    }

    openChangeManagementModule(param) {
        this.parentScope = param;
        this.initializeData();
    }
}




