// LINT_TAG 1990782D2B22D55419489F024767CE07B2D58F9DB7A5095441532D798E60386
'use strict';

var parentScope = {};
var currentScope = {};

import lodash from "lodash";

class AdvProductQualityModuleController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'failureModeEffectsModule';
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
        this.dataToConvert.forEach(x => data.fmePwadmin[x] = data.fmePwadmin[x] == "T");
        return data;
    }

    processRequestForSave(failureModeEffects) {
        this.dataToConvert.forEach(x => failureModeEffects[x] = failureModeEffects[x] ? "T" : "F");
        if (!failureModeEffects.securityGroup) {
            failureModeEffects.securityGroup = this.domain.currentSelectedSecurityGroupRecord.securityGroup;
        }
        if (!failureModeEffects.businessUnit) {
            failureModeEffects.businessUnit = this.userData.businessUnit;
        }
        return failureModeEffects;
    }

    initializeData() {
        this.failureModeEffects = {};
        let params = {
            "securityGroup": parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    parentScope.domain.currentSelectedModule
        };
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                data = this.processDataFromResponse(data);
                this.failureModeEffects = data.fmePwadmin;
                angular.element("#failureModeEffectsModule").modal("show");
            }
        });
    }

    performUpdate() {
        let params = {
            "fmePwadmin": this.processRequestForSave(lodash.cloneDeep(this.failureModeEffects))
        };
        this.dataService.saveOrUpdateFailureModeEffectsModule(params).then(result => {
            let data = result.data;
            if (data && data.fmePwadmin) {
                angular.element('#failureModeEffectsModule').modal('hide');
            }
        });
    }

    allowSubscribeAllLoginUpdated() {
        if (this.vm && this.vm.failureModeEffects) {
            this.vm.failureModeEffects.allowSubscribeOwnLogin = this.vm.failureModeEffects.allowSubscribeAllLogin ? false : this.vm.failureModeEffects.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (this.vm && this.vm.failureModeEffects) {
            this.vm.failureModeEffects.allowSubscribeAllLogin = this.vm.failureModeEffects.allowSubscribeOwnLogin ? false : this.vm.failureModeEffects.allowSubscribeAllLogin;
        }
    }
}

export function openAdvProductQualityModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData();
}

export default AdvProductQualityModuleController;
