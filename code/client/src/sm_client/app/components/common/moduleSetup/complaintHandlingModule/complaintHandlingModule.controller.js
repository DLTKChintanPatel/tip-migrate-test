// LINT_TAG 2848A72DAF2E14F079E862208FF6855C3C6D2C806E3581D755AEAAEEAA8F6BAC
'use strict';
var parentScope = {};
var currentScope = {};

import lodash from "lodash";
class ComplaintHandlingModuleController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'complaintHandlingModule';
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
    }

    processDataFromResponse(data) {
        data.chPwadmin.modSpecificMotd = data.chPwadmin.modSpecificMotd == 'T' ? true : false;
        data.chPwadmin.alwReassign = data.chPwadmin.alwReassign == 'T' ? true : false;
        data.chPwadmin.alwRvrsRvsOther = data.chPwadmin.alwRvrsRvsOther == 'T' ? true : false;
        data.chPwadmin.alwRvrsRvsCls = data.chPwadmin.alwRvrsRvsCls == 'T' ? true : false;
        data.chPwadmin.alwApprGroupAdd = data.chPwadmin.alwApprGroupAdd == 'T' ? true : false;
        data.chPwadmin.apprOverride = data.chPwadmin.apprOverride == 'T' ? true : false;
        data.chPwadmin.allowProcWc = data.chPwadmin.allowProcWc == 'T' ? true : false;
        data.chPwadmin.allowProcWe = data.chPwadmin.allowProcWe == 'T' ? true : false;
        data.chPwadmin.allowProcWca = data.chPwadmin.allowProcWca == 'T' ? true : false;
        data.chPwadmin.allowProcWcl = data.chPwadmin.allowProcWcl == 'T' ? true : false;
        data.chPwadmin.alwClearIfRvrs = data.chPwadmin.alwClearIfRvrs == 'T' ? true : false;
        data.chPwadmin.allowSubscribeOwnLogin = data.chPwadmin.allowSubscribeOwnLogin == 'T' ? true : false;
        data.chPwadmin.allowSubscribeAllLogin = data.chPwadmin.allowSubscribeAllLogin == 'T' ? true : false;
        data.chPwadmin.allowDocumentCreation = data.chPwadmin.allowDocumentCreation == 'T' ? true : false;
        data.chPwadmin.allowReassignEmailCc = data.chPwadmin.allowReassignEmailCc == 'T' ? true : false;
        data.chPwadmin.allowFracasReporting = data.chPwadmin.allowFracasReporting == 'T' ? true : false;
        data.chPwadmin.allowEarlyEditWclComments = data.chPwadmin.allowEarlyEditWclComments == 'T' ? true : false;
        data.chPwadmin.alwEditWoRev = data.chPwadmin.alwEditWoRev == 'T' ? true : false;
        return data;
    }

    processRequestForSave(complaintHandling) {
        complaintHandling.modSpecificMotd = complaintHandling.modSpecificMotd == true ? 'T' : 'F';
        complaintHandling.alwReassign = complaintHandling.alwReassign == true ? 'T' : 'F';
        complaintHandling.alwRvrsRvsOther = complaintHandling.alwRvrsRvsOther == true ? 'T' : 'F';
        complaintHandling.alwRvrsRvsCls = complaintHandling.alwRvrsRvsCls == true ? 'T' : 'F';
        complaintHandling.alwApprGroupAdd = complaintHandling.alwApprGroupAdd == true ? 'T' : 'F';
        complaintHandling.apprOverride = complaintHandling.apprOverride == true ? 'T' : 'F';
        complaintHandling.allowProcWc = complaintHandling.allowProcWc == true ? 'T' : 'F';
        complaintHandling.allowProcWe = complaintHandling.allowProcWe == true ? 'T' : 'F';
        complaintHandling.allowProcWca = complaintHandling.allowProcWca == true ? 'T' : 'F';
        complaintHandling.allowProcWcl = complaintHandling.allowProcWcl == true ? 'T' : 'F';
        complaintHandling.alwClearIfRvrs = complaintHandling.alwClearIfRvrs == true ? 'T' : 'F';
        complaintHandling.allowSubscribeOwnLogin = complaintHandling.allowSubscribeOwnLogin == true ? 'T' : 'F';
        complaintHandling.allowSubscribeAllLogin = complaintHandling.allowSubscribeAllLogin == true ? 'T' : 'F';
        complaintHandling.allowDocumentCreation = complaintHandling.allowDocumentCreation == true ? 'T' : 'F';
        complaintHandling.allowReassignEmailCc = complaintHandling.allowReassignEmailCc == true ? 'T' : 'F';
        complaintHandling.allowFracasReporting = complaintHandling.allowFracasReporting == true ? 'T' : 'F';
        complaintHandling.allowEarlyEditWclComments = complaintHandling.allowEarlyEditWclComments == true ? 'T' : 'F';
        complaintHandling.alwEditWoRev = complaintHandling.alwEditWoRev == true ? 'T' : 'F';
        if (!complaintHandling.securityGroup) complaintHandling.securityGroup = this.domain.currentSelectedSecurityGroupRecord.securityGroup;
        if (!complaintHandling.businessUnit) complaintHandling.businessUnit = this.userData.businessUnit;
        return complaintHandling;
    }

    initializeData() {
        this.complaintHandling = {};
        let params = {
            "securityGroup": parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    parentScope.domain.currentSelectedModule
        };

        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                data.chPwadmin = data.chPwadmin;
                data = this.processDataFromResponse(data);
                self.complaintHandling = data.chPwadmin;
                angular.element("#complaintHandlingModule").modal("show");
            }
        });
    }

    performUpdate() {
        let requestcomplaintHandling = this.processRequestForSave(lodash.cloneDeep(this.complaintHandling));
        let params = {
            "chPwadmin": requestcomplaintHandling
        };

        this.dataService.saveOrUpdateComplaintHandlingModule(params).then(result => {
            let data = result.data;
            if (data && data.chPwadmin) {
                angular.element('#complaintHandlingModule').modal('hide');
            }
        });
    }

    allowSubscribeAllLoginUpdated() {
        if (currentScope.complaintHandling) {
            currentScope.complaintHandling.allowSubscribeOwnLogin = currentScope.complaintHandling.allowSubscribeAllLogin ? false
                : currentScope.complaintHandling.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (currentScope.complaintHandling) {
            currentScope.complaintHandling.allowSubscribeAllLogin = currentScope.complaintHandling.allowSubscribeOwnLogin ? false
                : currentScope.complaintHandling.allowSubscribeAllLogin;
        }
    }
}

export function openComplaintHandlingModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData();
}

export default ComplaintHandlingModuleController;
