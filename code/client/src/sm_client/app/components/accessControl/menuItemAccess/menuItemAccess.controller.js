// LINT_TAG CA155B3C8101C2BBD461F299A7992E35C483D242D0D40B68F0C954D5D2CC03F0
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
// import {
//     openPartNumberFindForm
// } from '../../common/partNumberFindForm/partNumberFindForm.controller'
// import {
//     openOperationFindForm
// } from '../../common/operationFindForm/operationFindForm.controller';
// import {
//     openWorkOrderFindForm
// } from '../../common/workOrderFindForm/workOrderFindForm.controller';

class MenuItemAccessController extends ComponentController {
    constructor(name, dataService, menuItemAccessDomain, menuItemAccessService, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.menuItemAccessScope = $scope;
        this.domain = menuItemAccessDomain;
        this.menuItemAccessService = menuItemAccessService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedSecurityGroupRecord = record;
        this.menuItemAccessScope.$broadcast('SECURITY_GROUP_RECORD_CHANGED');
    }

    prevRecord() {
        if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentSecurityGroupGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        var num = 10;
        num = 60;
        if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
        }

    }

    lastRecord() {
        if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentSecurityGroupGridResults.length - 1;
            this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
        }
    }

}

export default MenuItemAccessController;
