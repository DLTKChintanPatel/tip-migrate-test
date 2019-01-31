// LINT_TAG E474D3071B3D629AA65B8F8F7927E9DE2D9F3157D2A4ED4F276DB4C1D9FE365C
'use strict';
var parentScope = {};
var currentScope = {};

import lodash from "lodash";

class TrainingManagementModuleController {
    constructor($stateParams, $state, $q, $scope, dataService, messageDialogBoxService) {
        this.name = 'trainingManagementModule';
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        currentScope = this;
    }

    processDataFromResponse(data) {
        data.tmPwadmin.modSpecificMotd = data.tmPwadmin.modSpecificMotd == 'T' ? true : false;
        data.tmPwadmin.modSpecificHlp = data.tmPwadmin.modSpecificHlp == 'T' ? true : false;
        data.tmPwadmin.editInstructorInfo = data.tmPwadmin.editInstructorInfo == 'T' ? true : false;
        data.tmPwadmin.removePersonnelFromSchedule = data.tmPwadmin.removePersonnelFromSchedule == 'T' ? true : false;
        data.tmPwadmin.editScaFields = data.tmPwadmin.editScaFields == 'T' ? true : false;
        data.tmPwadmin.editReasonForAbsence = data.tmPwadmin.editReasonForAbsence == 'T' ? true : false;
        data.tmPwadmin.alwSkillValidationOverride = data.tmPwadmin.alwSkillValidationOverride == 'T' ? true : false;
        if (data.tmPwadmin.personnelAccess == null || data.tmPwadmin.personnelAccess == undefined) data.tmPwadmin.personnelAccess = 2;
        return data;
    }

    processRequestForSave(trainingManagement) {
        trainingManagement.modSpecificMotd = trainingManagement.modSpecificMotd == true ? 'T' : 'F';
        trainingManagement.modSpecificHlp = trainingManagement.modSpecificHlp == true ? 'T' : 'F';
        trainingManagement.editInstructorInfo = trainingManagement.editInstructorInfo == true ? 'T' : 'F'; 
        trainingManagement.removePersonnelFromSchedule = trainingManagement.removePersonnelFromSchedule == true ? 'T' : 'F'; 
        trainingManagement.editScaFields = trainingManagement.editScaFields == true ? 'T' : 'F'; 
        trainingManagement.editReasonForAbsence = trainingManagement.editReasonForAbsence == true ? 'T' : 'F'; 
        trainingManagement.alwSkillValidationOverride = trainingManagement.alwSkillValidationOverride == true ? 'T' : 'F';

        if (!trainingManagement.securityGroup) trainingManagement.securityGroup = this.domain.currentSelectedSecurityGroupRecord.securityGroup;
        if (!trainingManagement.businessUnit) trainingManagement.businessUnit = this.userData.businessUnit;
        return trainingManagement;
    }

    initializeData() {
        this.trainingManagement = {};
        let params = {
            securityGroup: parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            businessUnit: this.userData.businessUnit,
            moduleType: parentScope.domain.currentSelectedModule
        }

        let self = this;
        return this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                data.tmPwadmin = data.tmPwAdmin;
                data = this.processDataFromResponse(data);
                self.trainingManagement = data.tmPwadmin;
            }
        });
    }

    performUpdate() {
        let requestTrainingManagement = this.processRequestForSave(lodash.cloneDeep(this.trainingManagement));
        let params = {
            tmPwAdmin: requestTrainingManagement
        }

        this.dataService.saveOrUpdateTrainingManagementModule(params).then(result => {
            let data = result.data;
            if (data && data.tmPwAdmin) {
                angular.element('#trainingManagementModule').modal('hide');
            }
        });
    }
}

export function openTrainingManagementModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData().then(()=>{
        angular.element("#trainingManagementModule").modal("show");
    });
    
}

export default TrainingManagementModuleController;
