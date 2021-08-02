// LINT_TAG BA39816B4B07745B0E9DC7001C149650DE7925AC4664C63932C4662A298BC2E3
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
        // this.failureModeEffects = {
        //     "securityGroup":          parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
        //     "businessUnit":           this.userData.businessUnit,
        //     "modSpecificMotd":        false,
        //     "allowDocumentCreation":  false,
        //     "alwApprGroupAdd":        false,
        //     "apprOverride":           false,
        //     "alwReassign":            false,
        //     "alwRvrsRvsOther":        false,
        //     "alwRvrsRvsCls":          false,
        //     "allowProcNew":           false,
        //     "allowProcWp":            false,
        //     "allowProcWcl":           false,
        //     "allowSubscribeOwnLogin": false,
        //     "allowSubscribeAllLogin": false,
        //     "allowReassignEmailCc":   false,
        //     "alwOverrideCaReq":       false
        // };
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
        if (this.failureModeEffects) {
            this.failureModeEffects.allowSubscribeOwnLogin = this.failureModeEffects.allowSubscribeAllLogin ? false : this.failureModeEffects.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (this.failureModeEffects) {
            this.failureModeEffects.allowSubscribeAllLogin = this.failureModeEffects.allowSubscribeOwnLogin ? false : this.failureModeEffects.allowSubscribeAllLogin;
        }
    }
}

export function openFailureModeEffectsModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData();
}

export default FailureModeEffectsModuleController;
