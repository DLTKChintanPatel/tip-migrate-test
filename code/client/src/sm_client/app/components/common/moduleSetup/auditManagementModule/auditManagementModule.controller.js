// LINT_TAG DEDC34F669AA9CC64A2D5493215E7E686F5E532D25674C4A6CDAEED9556F0FB5
'use strict';
var parentScope = {};
var currentScope = {};

import lodash from "lodash";
class AuditManagementModuleController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'auditManagementModule';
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
        if (data.amPwadmin) {
            data.amPwadmin.modSpecificHlp = data.amPwadmin.modSpecificHlp == 'T' ? true : false;
            data.amPwadmin.modSpecificMotd = data.amPwadmin.modSpecificMotd == 'T' ? true : false;
            data.amPwadmin.editCompletedAudit = data.amPwadmin.editCompletedAudit == 'T' ? true : false;
            data.amPwadmin.alwRvrsRvsCls = data.amPwadmin.alwRvrsRvsCls == 'T' ? true : false;
            data.amPwadmin.alwRvrsRvsOther = data.amPwadmin.alwRvrsRvsOther == 'T' ? true : false;
            data.amPwadmin.alwDelStatWa = data.amPwadmin.alwDelStatWa == 'T' ? true : false;
            data.amPwadmin.alwDelStatAll = data.amPwadmin.alwDelStatAll == 'T' ? true : false;
            data.amPwadmin.alwCompleteAudit = data.amPwadmin.alwCompleteAudit == 'T' ? true : false;
            data.amPwadmin.alwAssignedToEditOnly = data.amPwadmin.alwAssignedToEditOnly == 'T' ? true : false;
            data.amPwadmin.insertCriteria = data.amPwadmin.insertCriteria == 'T' ? true : false;
            data.amPwadmin.alwProcessRptPrint = data.amPwadmin.alwProcessRptPrint == 'T' ? true : false;
            data.amPwadmin.alwProcessGridExport = data.amPwadmin.alwProcessGridExport == 'T' ? true : false;
            data.amPwadmin.allowViewSupplierStatus = data.amPwadmin.allowViewSupplierStatus == 'T' ? true : false;
            data.amPwadmin.allowEditSupplierStatus = data.amPwadmin.allowEditSupplierStatus == 'T' ? true : false;
            data.amPwadmin.allowAuditApprove = data.amPwadmin.allowAuditApprove == 'T' ? true : false;
            data.amPwadmin.allowAuditUnapprove = data.amPwadmin.allowAuditUnapprove == 'T' ? true : false;
            data.amPwadmin.alwCreateSchedAudit = data.amPwadmin.alwCreateSchedAudit == 'T' ? true : false;
        }
        return data;
    }

    processRequestForSave(auditManagement) {
        auditManagement.modSpecificHlp = auditManagement.modSpecificHlp == true ? 'T' : 'F';
        auditManagement.modSpecificMotd = auditManagement.modSpecificMotd == true ? 'T' : 'F';
        auditManagement.editCompletedAudit = auditManagement.editCompletedAudit == true ? 'T' : 'F';
        auditManagement.alwRvrsRvsCls = auditManagement.alwRvrsRvsCls == true ? 'T' : 'F';
        auditManagement.alwRvrsRvsOther = auditManagement.alwRvrsRvsOther == true ? 'T' : 'F';
        auditManagement.alwDelStatWa = auditManagement.alwDelStatWa == true ? 'T' : 'F';
        auditManagement.alwDelStatAll = auditManagement.alwDelStatAll == true ? 'T' : 'F';
        auditManagement.alwCompleteAudit = auditManagement.alwCompleteAudit == true ? 'T' : 'F';
        auditManagement.alwAssignedToEditOnly = auditManagement.alwAssignedToEditOnly == true ? 'T' : 'F';
        auditManagement.insertCriteria = auditManagement.insertCriteria == true ? 'T' : 'F';
        auditManagement.alwProcessRptPrint = auditManagement.alwProcessRptPrint == true ? 'T' : 'F';
        auditManagement.alwProcessGridExport = auditManagement.alwProcessGridExport == true ? 'T' : 'F';
        auditManagement.allowViewSupplierStatus = auditManagement.allowViewSupplierStatus == true ? 'T' : 'F';
        auditManagement.allowEditSupplierStatus = auditManagement.allowEditSupplierStatus == true ? 'T' : 'F';
        auditManagement.allowAuditApprove = auditManagement.allowAuditApprove == true ? 'T' : 'F';
        auditManagement.allowAuditUnapprove = auditManagement.allowAuditUnapprove == true ? 'T' : 'F';
        auditManagement.alwCreateSchedAudit = auditManagement.alwCreateSchedAudit == true ? 'T' : 'F';
        if (!auditManagement.securityGroup) auditManagement.securityGroup = this.domain.currentSelectedSecurityGroupRecord.securityGroup;
        if (!auditManagement.businessUnit) auditManagement.businessUnit = this.userData.businessUnit;
        return auditManagement;
    }

    initializeData() {
        this.auditManagement = {};
        let params = {
            "securityGroup": parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    parentScope.domain.currentSelectedModule
        };

        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                data.amPwadmin = data.amPwadmin;
                data = this.processDataFromResponse(data);
                self.auditManagement = data.amPwadmin;
                angular.element("#auditManagementModule").modal("show");
            }
        });
    }

    performUpdate() {
        let requestauditManagement = this.processRequestForSave(lodash.cloneDeep(this.auditManagement));
        let params = {
            "amPwadmin": requestauditManagement
        };

        this.dataService.saveOrUpdateAuditManagementModule(params).then(result => {
            let data = result.data;
            if (data && data.amPwadmin) {
                angular.element('#auditManagementModule').modal('hide');
            }
        });
    }
}

export function openAuditManagementModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData();
}

export default AuditManagementModuleController;
