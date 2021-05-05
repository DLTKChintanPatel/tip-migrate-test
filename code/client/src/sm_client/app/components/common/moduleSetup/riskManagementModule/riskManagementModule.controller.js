// LINT_TAG 4760E87FF6FBF379DE5679D0F51010D380C1AF03AED91730AAFE6DA6A12DD8D7
'use strict';

var parentScope = {};
var currentScope = {};

import lodash from "lodash";

class RiskManagementModuleController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'riskManagementModule';
        this.dataService = dataService;
        this.scope = $scope;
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
            "alwApprGroupAdd",
            "apprOverride",
            "alwReassign",
            "alwRvrsRvsOther",
            "alwRvrsRvsCls",
            "allowProcNew",
            "allowProcWp",
            "allowProcWcl",
            "allowSubscribeOwnLogin",
            "allowSubscribeAllLogin",
            "allowReassignEmailCc"
        ];
    }

    processDataFromResponse(data) {
        this.dataToConvert.forEach(x => data.rskPwadmin[x] = data.rskPwadmin[x] == "T");
        return data;
    }

    processRequestForSave(riskManagement) {
        this.dataToConvert.forEach(x => riskManagement[x] = riskManagement[x] ? "T" : "F");
        if (!riskManagement.securityGroup) {
            riskManagement.securityGroup = this.domain.currentSelectedSecurityGroupRecord.securityGroup;
        }
        if (!riskManagement.businessUnit) {
            riskManagement.businessUnit = this.userData.businessUnit;
        }
        return riskManagement;
    }

    initializeData() {
        this.riskManagement = {};
        let params = {
            "securityGroup": parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    parentScope.domain.currentSelectedModule
        };
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                data = this.processDataFromResponse(data);
                this.riskManagement = data.rskPwadmin;
                angular.element("#riskManagementModule").modal("show");
            }
        });
    }

    performUpdate() {
        let params = {
            "rskPwadmin": this.processRequestForSave(lodash.cloneDeep(this.riskManagement))
        };
        this.dataService.saveOrUpdateRiskManagementModule(params).then(result => {
            let data = result.data;
            if (data && data.rskPwadmin) {
                angular.element('#riskManagementModule').modal('hide');
            }
        });
    }

    allowSubscribeAllLoginUpdated() {
        if (this.vm && this.vm.riskManagement) {
            this.vm.riskManagement.allowSubscribeOwnLogin = this.vm.riskManagement.allowSubscribeAllLogin ? false : this.vm.riskManagement.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (this.vm && this.vm.riskManagement) {
            this.vm.riskManagement.allowSubscribeAllLogin = this.vm.riskManagement.allowSubscribeOwnLogin ? false : this.vm.riskManagement.allowSubscribeAllLogin;
        }
    }
}

export function openRiskManagementModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData();
}

export default RiskManagementModuleController;
