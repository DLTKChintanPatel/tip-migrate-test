// LINT_TAG 465E0E91C2090A2477501F931F270320EE77BE970E868F493D682AEA0D6FEC66
'use strict';
var parentScope = {};
var currentScope = {};

import lodash from "lodash";
import Enums from '../../enums';
class StatisticalProcessControlModuleController {
    constructor($stateParams, $state, $q, $scope, dataService, messageDialogBoxService) {
        this.name = 'statisticalProcessControlModuleController';
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.enums = new Enums();
        currentScope = this;
                
        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }

    processDataFromResponse(data) {
        if (!data.spcPwadmin) {
            data.spcPwadmin = {};
        }
        data.spcPwadmin.modSpecificMotd = data.spcPwadmin.modSpecificMotd == 'F' ? false : true;
        data.spcPwadmin.alwRecalcControlLimits = data.spcPwadmin.alwRecalcControlLimits == 'T' ? true : false;
        return data;
    }

    processRequestForSave(statisticalProcessControl) {
        statisticalProcessControl.modSpecificMotd = statisticalProcessControl.modSpecificMotd == true ? 'T' : 'F';
        statisticalProcessControl.alwRecalcControlLimits = statisticalProcessControl.alwRecalcControlLimits == true ? 'T' : 'F';

        if (!statisticalProcessControl.securityGroup) statisticalProcessControl.securityGroup = parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup;
        if (!statisticalProcessControl.businessUnit) statisticalProcessControl.businessUnit = this.userData.businessUnit;
        return statisticalProcessControl;
    }

    initializeData() {
        this.statisticalProcessControl = {};
        let params = {
            "securityGroup": parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    parentScope.domain.currentSelectedModule
        };

        let self = this;
        return this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data) {
                data.spcPwadmin = data.spcPwadmin;
                data = this.processDataFromResponse(data);
                self.statisticalProcessControl = data.spcPwadmin;
            }
        });
    }

    performUpdate() {
        let requestStatisticalProcessControl = this.processRequestForSave(lodash.cloneDeep(this.statisticalProcessControl));
        let params = {
            "spcPwadmin": requestStatisticalProcessControl
        };

        this.dataService.saveOrUpdateStatisticalProcessControlModule(params).then(result => {
            let data = result.data;
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data && data.spcPwadmin) {
                angular.element('#statisticalProcessControlModule').modal('hide');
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
}

export function openStatisticalProcessControlModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData().then(()=>{
        angular.element("#statisticalProcessControlModule").modal("show");
    });
}

export default StatisticalProcessControlModuleController;
