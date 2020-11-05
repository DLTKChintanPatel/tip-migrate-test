// LINT_TAG 34A4A052245ADCD5E08B03AAC727BFA53F054B35CD11406C5EA8DA4684BFB32B
'use strict';
var parentScope = {};
var currentScope = {};

import lodash from "lodash";
class InProcessInspectionModuleController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'inProcessInspectionModule';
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
        data.ipPwadmin.modSpecificHlp = data.ipPwadmin.modSpecificHlp == 'T' ? true : false;
        data.ipPwadmin.modSpecificMotd = data.ipPwadmin.modSpecificMotd == 'T' ? true : false;
        data.ipPwadmin.editClosedInsp = data.ipPwadmin.editClosedInsp == 'T' ? true : false;
        data.ipPwadmin.editClosedQty = data.ipPwadmin.editClosedQty == 'T' ? true : false;
        data.ipPwadmin.editClosedSerial = data.ipPwadmin.editClosedSerial == 'T' ? true : false;
        data.ipPwadmin.useTemplates = data.ipPwadmin.useTemplates == 'T' ? true : false;
        data.ipPwadmin.insertCriteria = data.ipPwadmin.insertCriteria == 'T' ? true : false;
        data.ipPwadmin.allowEditKeyData = data.ipPwadmin.allowEditKeyData == 'T' ? true : false;
        data.ipPwadmin.allowOffline = data.ipPwadmin.allowOffline == 'T' ? true : false;
        data.ipPwadmin.allowUnlockOffline = data.ipPwadmin.allowUnlockOffline == 'T' ? true : false;
        data.ipPwadmin.allowConfigUpdate = data.ipPwadmin.allowConfigUpdate == 'T' ? true : false;
        data.ipPwadmin.allowViewEditInspections = data.ipPwadmin.allowViewEditInspections == 'T' ? true : false;
        data.ipPwadmin.allowEditInspectBy = data.ipPwadmin.allowEditInspectBy == 'T' ? true : false;
        data.ipPwadmin.allowCompleteInspection = data.ipPwadmin.allowCompleteInspection == 'T' ? true : false;
        data.ipPwadmin.allowUncheckFaiComplete = data.ipPwadmin.allowUncheckFaiComplete == 'T' ? true : false;
        data.ipPwadmin.allowCheckFaiRecComplete = data.ipPwadmin.allowCheckFaiRecComplete == 'T' ? true : false;
        data.ipPwadmin.allowEditClsInspCrit = data.ipPwadmin.allowEditClsInspCrit == 'T' ? true : false;
        data.ipPwadmin.allowConfigCreate = data.ipPwadmin.allowConfigCreate == 'T' ? true : false;
        data.ipPwadmin.allowInspectReverse = data.ipPwadmin.allowInspectReverse == 'T' ? true : false;
        data.ipPwadmin.allowIpCriteriaImport = data.ipPwadmin.allowIpCriteriaImport == 'T' ? true : false;
        data.ipPwadmin.allowIpResultsImport = data.ipPwadmin.allowIpResultsImport == 'T' ? true : false;
        data.ipPwadmin.allowInspDelete = data.ipPwadmin.allowInspDelete == 'T' ? true : false;

        return data;
    }

    processRequestForSave(inProcessInspection) {
        inProcessInspection.modSpecificHlp = inProcessInspection.modSpecificHlp == true ? 'T' : 'F';
        inProcessInspection.modSpecificMotd = inProcessInspection.modSpecificMotd == true ? 'T' : 'F';
        inProcessInspection.editClosedInsp = inProcessInspection.editClosedInsp == true ? 'T' : 'F';
        inProcessInspection.editClosedQty = inProcessInspection.editClosedQty == true ? 'T' : 'F';
        inProcessInspection.editClosedSerial = inProcessInspection.editClosedSerial == true ? 'T' : 'F';
        inProcessInspection.useTemplates = inProcessInspection.useTemplates == true ? 'T' : 'F';
        inProcessInspection.insertCriteria = inProcessInspection.insertCriteria == true ? 'T' : 'F';
        inProcessInspection.allowEditKeyData = inProcessInspection.allowEditKeyData == true ? 'T' : 'F';
        inProcessInspection.allowOffline = inProcessInspection.allowOffline == true ? 'T' : 'F';
        inProcessInspection.allowUnlockOffline = inProcessInspection.allowUnlockOffline == true ? 'T' : 'F';
        inProcessInspection.allowConfigUpdate = inProcessInspection.allowConfigUpdate == true ? 'T' : 'F';
        inProcessInspection.allowViewEditInspections = inProcessInspection.allowViewEditInspections == true ? 'T' : 'F';
        inProcessInspection.allowEditInspectBy = inProcessInspection.allowEditInspectBy == true ? 'T' : 'F';
        inProcessInspection.allowCompleteInspection = inProcessInspection.allowCompleteInspection == true ? 'T' : 'F';
        inProcessInspection.allowUncheckFaiComplete = inProcessInspection.allowUncheckFaiComplete == true ? 'T' : 'F';
        inProcessInspection.allowCheckFaiRecComplete = inProcessInspection.allowCheckFaiRecComplete == true ? 'T' : 'F';
        inProcessInspection.allowEditClsInspCrit = inProcessInspection.allowEditClsInspCrit == true ? 'T' : 'F';
        inProcessInspection.allowConfigCreate = inProcessInspection.allowConfigCreate == true ? 'T' : 'F';
        inProcessInspection.allowInspectReverse = inProcessInspection.allowInspectReverse == true ? 'T' : 'F';
        inProcessInspection.allowIpCriteriaImport = inProcessInspection.allowIpCriteriaImport == true ? 'T' : 'F';
        inProcessInspection.allowIpResultsImport = inProcessInspection.allowIpResultsImport == true ? 'T' : 'F';
        inProcessInspection.allowInspDelete = inProcessInspection.allowInspDelete == true ? 'T' : 'F';
        if (!inProcessInspection.securityGroup) inProcessInspection.securityGroup = this.domain.currentSelectedSecurityGroupRecord.securityGroup;
        if (!inProcessInspection.businessUnit) inProcessInspection.businessUnit = this.userData.businessUnit;
        return inProcessInspection;
    }

    initializeData() {
        this.inProcessInspection = {};
        let params = {
            "securityGroup": parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    parentScope.domain.currentSelectedModule
        };

        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                data.ipPwadmin = data.ipPwadmin;
                data = this.processDataFromResponse(data);
                self.inProcessInspection = data.ipPwadmin;
                angular.element("#inProcessInspectionModule").modal("show");
            }
        });
    }

    performUpdate() {
        let requestinProcessInspection = this.processRequestForSave(lodash.cloneDeep(this.inProcessInspection));
        let params = {
            "ipPwadmin": requestinProcessInspection
        };

        this.dataService.saveOrUpdateInProcessInspectionModule(params).then(result => {
            let data = result.data;
            if (data && data.ipPwadmin) {
                angular.element('#inProcessInspectionModule').modal('hide');
            }
        });
    }

    lotResultTabOptionChanged() {
        if (!this.inProcessInspection.editClosedInsp) {
            this.inProcessInspection.allowEditClsInspCrit = false;
            this.inProcessInspection.editClosedQty = false;
            this.inProcessInspection.editClosedSerial = false;
        }
    }
}

export function openInProcessInspectionModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData();
}

export default InProcessInspectionModuleController;
