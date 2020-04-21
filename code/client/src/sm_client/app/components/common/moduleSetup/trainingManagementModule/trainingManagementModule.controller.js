// LINT_TAG 1DBEC14FC025BD688D8B86B6D92261BB93703EC5248BF1D4BAE7FA1D21B91A7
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
                                
        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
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
