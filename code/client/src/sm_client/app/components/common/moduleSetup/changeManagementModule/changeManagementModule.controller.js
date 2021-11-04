// LINT_TAG 4760E87FF6FBF379DE5679D0F51010D380C1AF03AED91730AAFE6DA6A12DD8D7
'use strict';

var parentScope = {};
var currentScope = {};

import lodash from "lodash";

class ChangeManagementModuleController {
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

    processDataFromResponse(data) {
        if(data && data.cmPwadmin) {
            this.dataToConvert.forEach(x => data.cmPwadmin[x] = data.cmPwadmin[x] == "T");
        }
        return data;
    }

    processRequestForSave(changeManagement) {
        this.dataToConvert.forEach(x => changeManagement[x] = changeManagement[x] ? "T" : "F");
        if (!changeManagement.securityGroup) {
            changeManagement.securityGroup = this.domain.currentSelectedSecurityGroupRecord.securityGroup;
        }
        if (!changeManagement.businessUnit) {
            changeManagement.businessUnit = this.userData.businessUnit;
        }
        return changeManagement;
    }

    initializeData() {
        this.changeManagement = {};
        let params = {
            "securityGroup": parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    parentScope.domain.currentSelectedModule
        };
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
    }

    performUpdate() {
        let params = {
            "cmPwadmin": this.processRequestForSave(lodash.cloneDeep(this.changeManagement)),
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.saveOrUpdateChangeManagementModule(params).then(result => {
            let data = result.data;
            if (data && data.cmPwadmin) {
                angular.element('#changeManagementModule').modal('hide');
            }
        });
    }

    allowSubscribeAllLoginUpdated() {
        if (this.vm && this.vm.changeManagement) {
            this.vm.changeManagement.allowSubscribeOwnLogin = this.vm.changeManagement.allowSubscribeAllLogin ? false : this.vm.changeManagement.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (this.vm && this.vm.changeManagement) {
            this.vm.changeManagement.allowSubscribeAllLogin = this.vm.changeManagement.allowSubscribeOwnLogin ? false : this.vm.changeManagement.allowSubscribeAllLogin;
        }
    }
}

export function openChangeManagementModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData();
}

export default ChangeManagementModuleController;
