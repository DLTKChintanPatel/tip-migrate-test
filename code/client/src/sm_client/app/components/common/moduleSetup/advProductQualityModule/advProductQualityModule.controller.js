// LINT_TAG 4760E87FF6FBF379DE5679D0F51010D380C1AF03AED91730AAFE6DA6A12DD8D7
'use strict';

var parentScope = {};
var currentScope = {};

import lodash from "lodash";

class AdvProductQualityModuleController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'advProductQualityModule';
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
        this.dataToConvert.forEach(x => data.apqPwadmin[x] = data.apqPwadmin[x] == "T");
        return data;
    }

    processRequestForSave(advProductQuality) {
        this.dataToConvert.forEach(x => advProductQuality[x] = advProductQuality[x] ? "T" : "F");
        if (!advProductQuality.securityGroup) {
            advProductQuality.securityGroup = this.domain.currentSelectedSecurityGroupRecord.securityGroup;
        }
        if (!advProductQuality.businessUnit) {
            advProductQuality.businessUnit = this.userData.businessUnit;
        }
        return advProductQuality;
    }

    initializeData() {
        this.advProductQuality = {};
        let params = {
            "securityGroup": parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    parentScope.domain.currentSelectedModule
        };
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                data = this.processDataFromResponse(data);
                this.advProductQuality = data.apqPwadmin;
                angular.element("#advProductQualityModule").modal("show");
            }
        });
    }

    performUpdate() {
        let params = {
            "apqPwadmin": this.processRequestForSave(lodash.cloneDeep(this.advProductQuality))
        };
        this.dataService.saveOrUpdateAdvProductQualityModule(params).then(result => {
            let data = result.data;
            if (data && data.apqPwadmin) {
                angular.element('#advProductQualityModule').modal('hide');
            }
        });
    }

    allowSubscribeAllLoginUpdated() {
        if (this.vm && this.vm.advProductQuality) {
            this.vm.advProductQuality.allowSubscribeOwnLogin = this.vm.advProductQuality.allowSubscribeAllLogin ? false : this.vm.advProductQuality.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (this.vm && this.vm.advProductQuality) {
            this.vm.advProductQuality.allowSubscribeAllLogin = this.vm.advProductQuality.allowSubscribeOwnLogin ? false : this.vm.advProductQuality.allowSubscribeAllLogin;
        }
    }
}

export function openAdvProductQualityModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData();
}

export default AdvProductQualityModuleController;
