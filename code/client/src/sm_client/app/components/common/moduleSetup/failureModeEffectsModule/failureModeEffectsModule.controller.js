// LINT_TAG 97F7E9CA19C24A663F1866E38BAF52C6B8BD28274A4FB49BD19D0171EDE9172C
'use strict';

var parentScope = {};
var currentScope = {};

import lodash from "lodash";

class FailureModeEffectsModuleController {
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
            "allowCaDocumentCreation",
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
            "alwOverrideCaReq"
        ];
    }

    processDataFromResponse(data) {
        this.dataToConvert.forEach(x => {
            if (data.fmePwadmin[x]) {
                data.fmePwadmin[x] = data.fmePwadmin[x] == "T";
            }
        });
        return data;
    }

    processRequestForSave(failureModeEffects) {
        this.dataToConvert.forEach(x => failureModeEffects[x] = failureModeEffects[x] ? "T" : "F");
        if (!failureModeEffects.securityGroup) {
            failureModeEffects.securityGroup = parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup;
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
            if (data && data.fmePwadmin) {
                data = this.processDataFromResponse(data);
                this.failureModeEffects = data.fmePwadmin;
            }
            angular.element("#failureModeEffectsModule").modal("show");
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

export function openFailureModeEffectsModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData();
}

export default FailureModeEffectsModuleController;
