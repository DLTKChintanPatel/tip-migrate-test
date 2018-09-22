// LINT_TAG 2AD804F0D5B054845DBBCEE7BB88EB48CABE4FD3F2E41514E03A4B82D84EEF53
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
    }

    initializeData() {
        this.accessControl = {};
        let params = {
            securityGroup: parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            businessUnit: this.userData.businessUnit,
            moduleType: parentScope.domain.currentSelectedModule
        };

        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if(data) {
                data.acPwadmin.alwApprScheduleRecPurge = data.acPwadmin.alwApprScheduleRecPurge == 'T' ? true : false;
                self.accessControl = data.acPwadmin;
            }
        });
    }

    performUpdate() {
        this.accessControl.alwApprScheduleRecPurge = this.accessControl.alwApprScheduleRecPurge == true ? 'T' : 'F';
        let params = {
            acPwadmin: this.accessControl
        }

        this.dataService.saveOrUpdateAccessControlModule( params ).then( result => {
            let data = result.data;
            if(data && data.acPwadmin) {
                angular.element('#accessControlModule').modal('hide');
            }
        })
    }
}

export function openAccessControlModule (pageScope) {
    parentScope = pageScope;
    angular.element("#accessControlModule").modal("show");
    currentScope.initializeData();
}

export default AccessControlModuleController;