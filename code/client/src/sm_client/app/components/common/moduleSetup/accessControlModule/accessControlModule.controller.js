// LINT_TAG DB876D6B6CB41D562855B6E15CF0391E34085BC2849276C3B54C1B1806A9724B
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