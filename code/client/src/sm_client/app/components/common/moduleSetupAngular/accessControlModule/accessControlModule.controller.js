// LINT_TAG 333A08A1D6C935BFAA45DBF61AC8DD582B69693127F72AD6D851BBDA070B6C5F
'use strict';
var parentScope = {};
var currentScope = {};

class AccessControlModuleController {
    constructor ( $stateParams, $state, $q, $scope, dataService ) {
        this.name = 'accessControlModule';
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

    initializeData() {
        this.accessControl = {};
        let params = {
            "securityGroup": parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    parentScope.domain.currentSelectedModule
        };

        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                data.acPwadmin.alwApprScheduleRecPurge = data.acPwadmin.alwApprScheduleRecPurge == 'T' ? true : false;
                self.accessControl = data.acPwadmin;
            }
        });
    }

    performUpdate() {
        this.accessControl.alwApprScheduleRecPurge = this.accessControl.alwApprScheduleRecPurge == true ? 'T' : 'F';
        let params = {
            "acPwadmin": this.accessControl
        };

        this.dataService.saveOrUpdateAccessControlModule( params ).then( result => {
            let data = result.data;
            if (data && data.acPwadmin) {
                angular.element('#accessControlModule').modal('hide');
            }
        });
    }

    configureSchemaChanged() {
        this.accessControl.alwApplyView = 'F';
        this.accessControl.alwPreviewViewResults = 'F';
    }
}

export function openAccessControlModule (pageScope) {
    parentScope = pageScope;
    angular.element("#accessControlModule").modal("show");
    currentScope.initializeData();
}

export default AccessControlModuleController;