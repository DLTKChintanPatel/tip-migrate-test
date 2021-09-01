// LINT_TAG 6ABD79F1727F082B4F2CCC606274533E6E673A8BCB4F6D1CD61DA7416A77EDB4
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
            "allowReassignEmailCc",
            "allowUserOverrideRsk"
        ];
    }

    processDataFromResponse(data) {
        this.dataToConvert.forEach(x => {
            if (data.rskPwadmin[x]) {
                data.rskPwadmin[x] = data.rskPwadmin[x] == "T";
            }
        });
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
                if (data && data.rskPwadmin) {
                    data = this.processDataFromResponse(data);
                    this.riskManagement = data.rskPwadmin;
                }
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
        if (this.riskManagement) {
            this.riskManagement.allowSubscribeOwnLogin = this.riskManagement.allowSubscribeAllLogin ? false : this.riskManagement.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (this.riskManagement) {
            this.riskManagement.allowSubscribeAllLogin = this.riskManagement.allowSubscribeOwnLogin ? false : this.riskManagement.allowSubscribeAllLogin;
        }
    }
}

export function openRiskManagementModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData();
}

export default RiskManagementModuleController;
