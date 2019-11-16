// LINT_TAG 2608C1F4BA84D0AA948782BCE91CF31267DD23C1B971B64367045C15F46640A9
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
            "securityGroup": parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    parentScope.domain.currentSelectedModule
        };

        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                // data.mdPwadmin.alwEditMfgPlan = data.mdPwadmin.alwEditMfgPlan == 'T' ? true : false;
                // data.mdPwadmin.alwPriorRlsPlan = data.mdPwadmin.alwPriorRlsPlan == 'T' ? true : false;
                // data.mdPwadmin.alwRmvHold = data.mdPwadmin.alwRmvHold == 'T' ? true : false;
                // data.mdPwadmin.alwAssocMfgPlan = data.mdPwadmin.alwAssocMfgPlan == 'T' ? true : false;
                data.mdPwadmin.alwAddRequirement = data.mdPwadmin.alwAddRequirement == 'T' ? true : false;
                data.mdPwadmin.allowApprovalOverride = data.mdPwadmin.allowApprovalOverride == 'T' ? true : false;
                data.mdPwadmin.alwEditWorkOrder = data.mdPwadmin.alwEditWorkOrder == 'T' ? true : false;
                self.accessControl = data.mdPwadmin;
            }
        });
    }

    performUpdate() {
        let request = {};
        // request.alwEditMfgPlan = this.accessControl.alwEditMfgPlan == true ? 'T' : 'F';
        // request.alwPriorRlsPlan = this.accessControl.alwPriorRlsPlan == true ? 'T' : 'F';
        // request.alwRmvHold = this.accessControl.alwRmvHold == true ? 'T' : 'F';
        // request.alwAssocMfgPlan = this.accessControl.alwAssocMfgPlan == true ? 'T' : 'F';
        request.alwAddRequirement = this.accessControl.alwAddRequirement == true ? 'T' : 'F';
        request.allowApprovalOverride = this.accessControl.allowApprovalOverride == true ? 'T' : 'F';
        request.alwEditWorkOrder = this.accessControl.alwEditWorkOrder == true ? 'T' : 'F';
        request.mdPwadminPk = this.accessControl.mdPwadminPk;

        let params = {
            "mdPwadmin":     request,
            "securityGroup": parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit
        };

        this.dataService.saveOrUpdatemasterDataModule( params ).then( result => {
            let data = result.data;
            if (data && data.mdPwadmin) {
                angular.element('#masterDataModule').modal('hide');
            }
        });
    }
}

export function openMasterDataModule (pageScope) {
    parentScope = pageScope;
    angular.element("#masterDataModule").modal("show");
    currentScope.initializeData();
}

export default masterDataModuleController;