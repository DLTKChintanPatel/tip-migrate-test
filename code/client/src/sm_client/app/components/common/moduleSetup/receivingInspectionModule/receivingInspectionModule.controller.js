// LINT_TAG DA1BA8C64A70B18C24CB708443AC9D2AC4B6327C081DCA6CA780F59DA2D698E1
'use strict';
var parentScope = {};
var currentScope = {};

import lodash from "lodash";
class ReceivingInspectionModuleController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'receivingInspectionModule';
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

    editClosedInspChanged() {
        let that = this;
        if (!that.receivingInspection.editClosedInsp) {
            that.receivingInspection.editClosedQty = false;
            that.receivingInspection.editClosedSerial = false;
        }
    }

    processDataFromResponse(data) {
        data.riPwadmin.allowAddRemoveClause = data.riPwadmin.allowAddRemoveClause == 'T' ? true : false;
        data.riPwadmin.allowCheckFaiRecComplete = data.riPwadmin.allowCheckFaiRecComplete == 'T' ? true : false;
        data.riPwadmin.allowConfigCreate = data.riPwadmin.allowConfigCreate == 'T' ? true : false;
        data.riPwadmin.allowConfigUpdate = data.riPwadmin.allowConfigUpdate == 'T' ? true : false;
        data.riPwadmin.allowDestroy = data.riPwadmin.allowDestroy == 'T' ? true : false;
        data.riPwadmin.allowEditKeyData = data.riPwadmin.allowEditKeyData == 'T' ? true : false;
        data.riPwadmin.allowMassUpdateMaster = data.riPwadmin.allowMassUpdateMaster == 'T' ? true : false;
        data.riPwadmin.allowNcr = data.riPwadmin.allowNcr == 'T' ? true : false;
        data.riPwadmin.allowReprocessAutomation = data.riPwadmin.allowReprocessAutomation == 'T' ? true : false;
        data.riPwadmin.allowRtv = data.riPwadmin.allowRtv == 'T' ? true : false;
        data.riPwadmin.allowScrap = data.riPwadmin.allowScrap == 'T' ? true : false;
        data.riPwadmin.allowViewEditInspections = data.riPwadmin.allowViewEditInspections == 'T' ? true : false;
        data.riPwadmin.alwInspReverse = data.riPwadmin.alwInspReverse == 'T' ? true : false;
        data.riPwadmin.editClosedInsp = data.riPwadmin.editClosedInsp == 'T' ? true : false;
        data.riPwadmin.editClosedQty = data.riPwadmin.editClosedQty == 'T' ? true : false;
        data.riPwadmin.editClosedSerial = data.riPwadmin.editClosedSerial == 'T' ? true : false;
        data.riPwadmin.editQtysOnMaint = data.riPwadmin.editQtysOnMaint == 'T' ? true : false;
        data.riPwadmin.insertCriteria = data.riPwadmin.insertCriteria == 'T' ? true : false;
        data.riPwadmin.modSpecificHlp = data.riPwadmin.modSpecificHlp == 'T' ? true : false;
        data.riPwadmin.modSpecificMotd = data.riPwadmin.modSpecificMotd == 'T' ? true : false;
        data.riPwadmin.recordSourceInsp = data.riPwadmin.recordSourceInsp == 'T' ? true : false;
        data.riPwadmin.useTemplates = data.riPwadmin.useTemplates == 'T' ? true : false;
        data.riPwadmin.allowRiCriteriaImport = data.riPwadmin.allowRiCriteriaImport == 'T' ? true : false;
        data.riPwadmin.allowRiResultsImport = data.riPwadmin.allowRiResultsImport == 'T' ? true : false;
        data.riPwadmin.allowMassUpdateRi = data.riPwadmin.allowMassUpdateRi == 'T' ? true : false;
        data.riPwadmin.alwApproveInsp = data.riPwadmin.alwApproveInsp == 'T' ? true : false;
        data.riPwadmin.alwUnapproveInsp = data.riPwadmin.alwUnapproveInsp == 'T' ? true : false;
        if (data.riPwadmin.riPwadminExt) {
            data.riPwadmin.allowUserToEditSrcInsp = data.riPwadmin.riPwadminExt.allowUserToEditSrcInsp === 'T' ? true : false;
            data.riPwadmin.riPwadminExtPk =  data.riPwadmin.riPwadminExt.riPwadminPk;
        } else {
            data.riPwadmin.allowUserToEditSrcInsp = 'T';
            data.riPwadmin.riPwadminExtPk = 0;
        }
        return data;
    }

    processRequestForSave(receivingInspection) {
        receivingInspection.modSpecificHlp = receivingInspection.modSpecificHlp == true ? 'T' : 'F';
        receivingInspection.modSpecificMotd = receivingInspection.modSpecificMotd == true ? 'T' : 'F';
        receivingInspection.editClosedInsp = receivingInspection.editClosedInsp == true ? 'T' : 'F';
        receivingInspection.recordSourceInsp = receivingInspection.recordSourceInsp == true ? 'T' : 'F';
        receivingInspection.editClosedQty = receivingInspection.editClosedQty == true ? 'T' : 'F';
        receivingInspection.editClosedSerial = receivingInspection.editClosedSerial == true ? 'T' : 'F';
        receivingInspection.alwInspReverse = receivingInspection.alwInspReverse == true ? 'T' : 'F';
        receivingInspection.allowRtv = receivingInspection.allowRtv == true ? 'T' : 'F';
        receivingInspection.allowScrap = receivingInspection.allowScrap == true ? 'T' : 'F';
        receivingInspection.editQtysOnMaint = receivingInspection.editQtysOnMaint == true ? 'T' : 'F';
        receivingInspection.allowEditKeyData = receivingInspection.allowEditKeyData == true ? 'T' : 'F';
        receivingInspection.insertCriteria = receivingInspection.insertCriteria == true ? 'T' : 'F';
        receivingInspection.allowMassUpdateMaster = receivingInspection.allowMassUpdateMaster == true ? 'T' : 'F';
        receivingInspection.allowAddRemoveClause = receivingInspection.allowAddRemoveClause == true ? 'T' : 'F';
        receivingInspection.useTemplates = receivingInspection.useTemplates == true ? 'T' : 'F';
        receivingInspection.allowDestroy = receivingInspection.allowDestroy == true ? 'T' : 'F';
        receivingInspection.allowReprocessAutomation = receivingInspection.allowReprocessAutomation == true ? 'T' : 'F';
        receivingInspection.allowNcr = receivingInspection.allowNcr == true ? 'T' : 'F';
        receivingInspection.allowViewEditInspections = receivingInspection.allowViewEditInspections == true ? 'T' : 'F';
        receivingInspection.allowConfigUpdate = receivingInspection.allowConfigUpdate == true ? 'T' : 'F';
        receivingInspection.allowCheckFaiRecComplete = receivingInspection.allowCheckFaiRecComplete == true ? 'T' : 'F';
        receivingInspection.allowConfigCreate = receivingInspection.allowConfigCreate == true ? 'T' : 'F';
        receivingInspection.allowRiCriteriaImport = receivingInspection.allowRiCriteriaImport == true ? 'T' : 'F';
        receivingInspection.allowRiResultsImport = receivingInspection.allowRiResultsImport == true ? 'T' : 'F';
        receivingInspection.allowMassUpdateRi = receivingInspection.allowMassUpdateRi == true ? 'T' : 'F';
        receivingInspection.alwApproveInsp = receivingInspection.alwApproveInsp == true ? 'T' : 'F';
        receivingInspection.alwUnapproveInsp = receivingInspection.alwUnapproveInsp == true ? 'T' : 'F';
        if (!receivingInspection.securityGroup) receivingInspection.securityGroup = this.domain.currentSelectedSecurityGroupRecord.securityGroup;
        if (!receivingInspection.businessUnit) receivingInspection.businessUnit = this.userData.businessUnit;
        receivingInspection.riPwadminExt = {
            'allowUserToEditSrcInsp': receivingInspection.allowUserToEditSrcInsp ? 'T' : 'F',
            'businessUnit':          receivingInspection.businessUnit,
            'securityGroup':         receivingInspection.securityGroup,
            'riPwadminPk':           receivingInspection.riPwadminExtPk
        };
        return receivingInspection;
    }

    initializeData() {
        this.receivingInspection = {};
        let params = {
            "securityGroup": parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    parentScope.domain.currentSelectedModule
        };

        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                data.riPwadmin = data.riPwadmin;
                data = this.processDataFromResponse(data);
                self.receivingInspection = data.riPwadmin;
                angular.element("#receivingInspectionModule").modal("show");
            }
        });
    }

    performUpdate() {
        let requestreceivingInspection = this.processRequestForSave(lodash.cloneDeep(this.receivingInspection));
        let params = {
            "riPwadmin": requestreceivingInspection
        };

        this.dataService.saveOrUpdateReceivingInspectionModule(params).then(result => {
            let data = result.data;
            if (data && data.riPwadmin) {
                angular.element('#receivingInspectionModule').modal('hide');
            }
        });
    }
}

export function openReceivingInspectionModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData();
}

export default ReceivingInspectionModuleController;
