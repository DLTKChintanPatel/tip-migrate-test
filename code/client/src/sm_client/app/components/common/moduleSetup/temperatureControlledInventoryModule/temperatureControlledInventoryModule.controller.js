// LINT_TAG 35EA8B0E88B62E726822EBAFA2A705A3407EB9ED249723885428893600383C3C
'use strict';
var parentScope = {};
var currentScope = {};
import Enums from "../../enums";

import lodash from "lodash";
class TemperatureControlledInventoryModuleController {
    constructor($stateParams, $state, $q, $scope, dataService, messageDialogBoxService) {
        this.name = 'temperatureControlledInventoryModule';
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.checkBoxesDefaultFalse = [
            'limitChangeInventoryStatusOnly',
            'allowInventoryRequalification',
            'allowPreReleaseCheckOut',
            'allowInventoryItemSplit',
            'allowTransAllocLabWork',
            'allowEntryShelflifeExpdate',
            'allowEntryRemRoomMins'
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
        if (data.conditionalFormattingAllowance == undefined || data.conditionalFormattingAllowance == null) {
            data.conditionalFormattingAllowance = 0;
        }
        return data;
    }

    processRequestForSave(data) {
        let checkBoxes = this.checkBoxesDefaultFalse;
        checkBoxes.forEach(checkBox => {
            data[checkBox] = data[checkBox] == true ? 'T' : 'F';
        });
        data.conditionalFormattingAllowance = parseInt(data.conditionalFormattingAllowance);
        return data;
    }

    initializeData() {
        this.tcmPwadmin = {};
        let params = {
            securityGroup: parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            businessUnit: this.userData.businessUnit,
            moduleType: parentScope.domain.currentSelectedModule
        }

        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                self.tcmPwadmin = this.processDataFromResponse(data.tcmPwadmin);
                angular.element("#tcmPwadminModule").modal("show");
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
        let tcmPwadmin = this.processRequestForSave(lodash.cloneDeep(this.tcmPwadmin));
        let params = {
            securityGroup: parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            businessUnit: this.userData.businessUnit,
            tcmPwadmin: tcmPwadmin
        };

        this.dataService.saveOrUpdateTemperatureControlledInventoryModule(params).then(result => {
            let data = result.data;
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                angular.element("#tcmPwadminModule").modal("hide");
            }
        });
    }
}

export function openTemperatureControlledInventoryModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData();
}

export default TemperatureControlledInventoryModuleController;
