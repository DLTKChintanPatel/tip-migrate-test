// LINT_TAG 995C3F7C94A04982505178D88216DE1A74CCA75D9D3D0443BD9F13D434E98F87
'use strict';
var parentScope = {};
var currentScope = {};

import lodash from "lodash";
import Enums from '../../enums';
class ShopFloorExecutionModuleController {
    constructor($stateParams, $state, $q, $scope, dataService, messageDialogBoxService) {
        this.name = 'shopFloorExecutionModule';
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
        if (!data.sfePwadmin) {
            data.sfePwadmin = {};
        }
        data.sfePwadmin.modSpecificMotd = data.sfePwadmin.modSpecificMotd == 'F' ? false : true;
        data.sfePwadmin.allowViewWorkOrderNotes = data.sfePwadmin.allowViewWorkOrderNotes == 'F' ? false : true;
        data.sfePwadmin.allowViewNonconformTab = data.sfePwadmin.allowViewNonconformTab == 'F' ? false : true;
        data.sfePwadmin.allowViewAllWorkOrderTime = data.sfePwadmin.allowViewAllWorkOrderTime == 'T' ? true : false;
        data.sfePwadmin.workAssignmentsByDept = data.sfePwadmin.workAssignmentsByDept == 'T' ? true : false;
        data.sfePwadmin.workAssignmentsSupBy = data.sfePwadmin.workAssignmentsSupBy == 'T' ? true : false;
        data.sfePwadmin.shopFloorInspection = data.sfePwadmin.shopFloorInspection == 'T' ? true : false;
        data.sfePwadmin.shopFloorManufacturing = data.sfePwadmin.shopFloorManufacturing == 'T' ? true : false;
        data.sfePwadmin.shopFloorOther = data.sfePwadmin.shopFloorOther == 'T' ? true : false;
        data.sfePwadmin.alwEditMfgPlan = data.sfePwadmin.alwEditMfgPlan == 'T' ? true : false;
        data.sfePwadmin.alwPriorRlsPlan = data.sfePwadmin.alwPriorRlsPlan == 'T' ? true : false;
        data.sfePwadmin.alwRmvHold = data.sfePwadmin.alwRmvHold == 'T' ? true : false;
        data.sfePwadmin.alwAssocMfgPlan = data.sfePwadmin.alwAssocMfgPlan == 'T' ? true : false;
        data.sfePwadmin.alwAddRequirement = data.sfePwadmin.alwAddRequirement == 'T' ? true : false;
        data.sfePwadmin.allowApprovalOverride = data.sfePwadmin.allowApprovalOverride == 'T' ? true : false;
        data.sfePwadmin.alwEditWorkOrder = data.sfePwadmin.alwEditWorkOrder == 'T' ? true : false;
        data.sfePwadmin.alwEditApprType = data.sfePwadmin.alwEditApprType == 'T' ? true : false;
        data.sfePwadmin.allowClockOffOtherUser = data.sfePwadmin.allowClockOffOtherUser == 'T' ? true : false;
        data.sfePwadmin.alwEditRouteInspStepOnly = data.sfePwadmin.alwEditRouteInspStepOnly == 'T' ? true : false;
        data.sfePwadmin.allowReverseStartedOpStep = data.sfePwadmin.allowReverseStartedOpStep == 'T' ? true : false;
        data.sfePwadmin.allowReverseCompletedOpStep = data.sfePwadmin.allowReverseCompletedOpStep == 'T' ? true : false;
        return data;
    }

    processRequestForSave(shopFloorExecution) {
        shopFloorExecution.modSpecificMotd = shopFloorExecution.modSpecificMotd == false ? 'F' : 'T';
        shopFloorExecution.allowViewWorkOrderNotes = shopFloorExecution.allowViewWorkOrderNotes == false ? 'F' : 'T';
        shopFloorExecution.allowViewNonconformTab = shopFloorExecution.allowViewNonconformTab == false ? 'F' : 'T';
        shopFloorExecution.allowViewAllWorkOrderTime = shopFloorExecution.allowViewAllWorkOrderTime == true ? 'T' : 'F';
        shopFloorExecution.workAssignmentsByDept = shopFloorExecution.workAssignmentsByDept == true ? 'T' : 'F';
        shopFloorExecution.workAssignmentsSupBy = shopFloorExecution.workAssignmentsSupBy == true ? 'T' : 'F';
        shopFloorExecution.shopFloorInspection = shopFloorExecution.shopFloorInspection == true ? 'T' : 'F';
        shopFloorExecution.shopFloorManufacturing = shopFloorExecution.shopFloorManufacturing == true ? 'T' : 'F';
        shopFloorExecution.shopFloorOther = shopFloorExecution.shopFloorOther == true ? 'T' : 'F';
        shopFloorExecution.alwEditMfgPlan = shopFloorExecution.alwEditMfgPlan == true ? 'T' : 'F';
        shopFloorExecution.alwPriorRlsPlan = shopFloorExecution.alwPriorRlsPlan == true ? 'T' : 'F';
        shopFloorExecution.alwRmvHold = shopFloorExecution.alwRmvHold == true ? 'T' : 'F';
        shopFloorExecution.alwAssocMfgPlan = shopFloorExecution.alwAssocMfgPlan == true ? 'T' : 'F';
        shopFloorExecution.alwAddRequirement = shopFloorExecution.alwAddRequirement == true ? 'T' : 'F';
        shopFloorExecution.allowApprovalOverride = shopFloorExecution.allowApprovalOverride == true ? 'T' : 'F';
        shopFloorExecution.alwEditWorkOrder = shopFloorExecution.alwEditWorkOrder == true ? 'T' : 'F';
        shopFloorExecution.alwEditApprType = shopFloorExecution.alwEditApprType == true ? 'T' : 'F';
        shopFloorExecution.allowClockOffOtherUser = shopFloorExecution.allowClockOffOtherUser == true ? 'T' : 'F';
        shopFloorExecution.alwEditRouteInspStepOnly = shopFloorExecution.alwEditRouteInspStepOnly == true ? 'T' : 'F';
        shopFloorExecution.allowReverseStartedOpStep = shopFloorExecution.allowReverseStartedOpStep == true ? 'T' : 'F';
        shopFloorExecution.allowReverseCompletedOpStep = shopFloorExecution.allowReverseCompletedOpStep == true ? 'T' : 'F';

        if (!shopFloorExecution.securityGroup) shopFloorExecution.securityGroup = this.domain.currentSelectedSecurityGroupRecord.securityGroup;
        if (!shopFloorExecution.businessUnit) shopFloorExecution.businessUnit = this.userData.businessUnit;
        return shopFloorExecution;
    }

    initializeData() {
        this.shopFloorExecution = {};
        let params = {
            "securityGroup": parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    parentScope.domain.currentSelectedModule
        };

        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data) {
                data.sfePwadmin = data.sfePwadmin;
                data = this.processDataFromResponse(data);
                self.shopFloorExecution = data.sfePwadmin;
                angular.element("#shopFloorExecutionModule").modal("show");
            }
        });
    }

    toggleAllowViewAlWorkOrder() {
        /**  dx-check-box updates value of allowViewallWorkOrderTime AFTER click is processed. So we check for true
        /   to toggle allowClockOffOtherUser to false.
        */  
        if(this.shopFloorExecution.allowViewAllWorkOrderTime == true) {
            this.shopFloorExecution.allowClockOffOtherUser = false;
        }
    }

    performUpdate() {
        let requestShopFloorExecution = this.processRequestForSave(lodash.cloneDeep(this.shopFloorExecution));
        let params = {
            "sfePwadmin": requestShopFloorExecution
        };

        this.dataService.saveOrUpdateShopFloorExecutionModule(params).then(result => {
            let data = result.data;
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data && data.sfePwadmin) {
                angular.element('#shopFloorExecutionModule').modal('hide');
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

export function openShopFloorExecutionModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData();
}

export default ShopFloorExecutionModuleController;
