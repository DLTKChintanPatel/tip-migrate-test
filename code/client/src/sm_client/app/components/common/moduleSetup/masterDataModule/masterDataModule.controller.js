// LINT_TAG 6E373038524E31BE41DAC7A05B009FFE53BE10043311B39544EBC635186514E5
'use strict';
var parentScope = {};
var currentScope = {};

class masterDataModuleController {
    constructor ( $stateParams, $state, $q, $scope, dataService ) {
        this.name = 'masterDataModule';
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
                data.mdPwadmin.alwEditMfgPlan = data.mdPwadmin.alwEditMfgPlan == 'T' ? true : false;
                data.mdPwadmin.alwPriorRlsPlan = data.mdPwadmin.alwPriorRlsPlan == 'T' ? true : false;
                data.mdPwadmin.alwRmvHold = data.mdPwadmin.alwRmvHold == 'T' ? true : false;
                data.mdPwadmin.alwAssocMfgPlan = data.mdPwadmin.alwAssocMfgPlan == 'T' ? true : false;
                data.mdPwadmin.alwAddRequirement = data.mdPwadmin.alwAddRequirement == 'T' ? true : false;
                data.mdPwadmin.allowApprovalOverride = data.mdPwadmin.allowApprovalOverride == 'T' ? true : false;
                self.accessControl = data.mdPwadmin;
            }
        });
    }

    performUpdate() {
        this.accessControl.alwEditMfgPlan = this.accessControl.alwEditMfgPlan == true ? 'T' : 'F';
        this.accessControl.alwPriorRlsPlan = this.accessControl.alwPriorRlsPlan == true ? 'T' : 'F';
        this.accessControl.alwRmvHold = this.accessControl.alwRmvHold == true ? 'T' : 'F';
        this.accessControl.alwAssocMfgPlan = this.accessControl.alwAssocMfgPlan == true ? 'T' : 'F';
        this.accessControl.alwAddRequirement = this.accessControl.alwAddRequirement == true ? 'T' : 'F';
        this.accessControl.allowApprovalOverride = this.accessControl.allowApprovalOverride == true ? 'T' : 'F';

        let params = {
            mdPwadmin: this.accessControl
        }

        this.dataService.saveOrUpdatemasterDataModule( params ).then( result => {
            let data = result.data;
            if(data && data.mdPwadmin) {
                angular.element('#masterDataModule').modal('hide');
            }
        })
    }
}

export function openMasterDataModule (pageScope) {
    parentScope = pageScope;
    angular.element("#masterDataModule").modal("show");
    currentScope.initializeData();
}

export default masterDataModuleController;