// LINT_TAG 286A48CCDCC5FFC50BBA406D9AE50B3DEE035B79382E20430F5E2D6556231121
'use strict';
import $log from 'hlog';
var parentScope = {};
var currentScope = {};
import Enums from "../../enums";

import lodash from "lodash";
class SerialNumberModuleController {
    constructor($stateParams, $state, $q, $scope, dataService, messageDialogBoxService) {
        this.name = 'serialNumberModule';
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.checkBoxesDefaultFalse = [
            'upperConfigDel',
            'lowerConfigDel',
            'promptUserForBom',
            'allowChangeTraceMethod',
            'allowSnUnassign',
            'allowConfigCreate',
            'allowConfigUpdate',
            'allowEditConfigEffDate',
            'allowEditRevDiffInConfig',
            'allowEditDesignRev',
            'forcePwOnDeviceAppr',
            'allowLowerQaConfirm',
            'allowLowerConfigInsert',
            'allowDevhistPriorConfig',
            'allowAutoCustSnAssign'
        ];
        this.checkBoxesDefaultTrue = [
            'modSpecificMotd',
            'allowConfigComplete',
            'allowDeviceApprConfig',
            'allowModifyKeyDataConfig',
            'allowChangeNontraceFields',
            'allowCreateNewConfig',
            'allowRefreshPartRevision',
            'allowModifyKeyDataBom',
            'allowCopyBom',
            'allowSecControlData',
            'allowLimitOpcodeConfigs',
            'allowManualSnAssign',
        ];
        currentScope = this;
        this.enums = new Enums();

        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }

    processDataFromResponse(data) {
        if (!data) {
            data = {};
        }
        this.checkBoxesDefaultFalse.forEach(checkBox => {
            data[checkBox] = data[checkBox] == 'T' ? true : false;
        });
        this.checkBoxesDefaultTrue.forEach(checkBox => {
            data[checkBox] = data[checkBox] == 'F' ? false : true;
        });
        return data;
    }

    processRequestForSave(data) {
        let checkBoxes = this.checkBoxesDefaultTrue.concat(this.checkBoxesDefaultFalse);
        checkBoxes.forEach(checkBox => {
            data[checkBox] = data[checkBox] == true ? 'T' : 'F';
        });
        return data;
    }

    initializeData() {
        this.snPwadmin = {};
        let params = {
            "securityGroup": parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    parentScope.domain.currentSelectedModule
        };

        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            $log.info("initializeData result: ".result);
            let data = result.data;
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                self.snPwadmin = this.processDataFromResponse(data.snPwadmin);
                angular.element("#snPwadminModule").modal("show");
            }
        });
    }

    showWarningMessage(keyFori18nTranslation) {
        let translatedi18nPropertyValue = keyFori18nTranslation.trim();
        if (this.vari[0][translatedi18nPropertyValue]) {
            translatedi18nPropertyValue = this.vari[0][translatedi18nPropertyValue];
        }
        this.messageDialogBoxService.show(translatedi18nPropertyValue, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    performUpdate() {
        let snPwadmin = this.processRequestForSave(lodash.cloneDeep(this.snPwadmin));
        let params = {
            "securityGroup": parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "snPwadmin":     snPwadmin
        };
        if(params.snPwadmin && !params.snPwadmin.securityGroup) {
            params.snPwadmin.securityGroup = params.securityGroup;
        }
        this.dataService.saveOrUpdateSerialNumberModule(params).then(result => {
            let data = result.data;
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                angular.element("#snPwadminModule").modal("hide");
            }
        });
    }
}

export function openSerialNumberModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData();
}

export default SerialNumberModuleController;
