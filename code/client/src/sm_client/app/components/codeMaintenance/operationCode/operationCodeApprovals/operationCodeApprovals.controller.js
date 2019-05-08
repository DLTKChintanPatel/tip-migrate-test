// LINT_TAG B361F7E36A1333EC0A2794842DAEA00D47F085E6F47FA856C4D40DC7621E6908
'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class OperationCodeApprovalsController extends OperationCodeController {
    constructor(operationCodeApprovalsService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout, mdManufacturingPlanDomain, messageDialogBoxService ) {
        super('operationCodeApprovals', dataService, operationcodedomain, operationCodeApprovalsService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService, $timeout, $location);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.operationCodeApprovalsService = operationCodeApprovalsService;
        this.domain = operationcodedomain;
        this.vari = this.dataService.returnLanguage();
        $scope.$on('OPERATION_RECORD_CHANGED', function (event, arg) {
            $scope.$broadcast("APPROVAL_PARENT_RECORD_CHANGED");
            this.viewOnlyCheck();
        });
        this.viewOnlyCheck();
    }

    viewOnlyCheck() {
        this.screenIsViewOnly = false;
        if (this.domain.currentSelectedOperationRecord.rstatus == "I" || this.domain.currentSelectedOperationRecord.businessUnit != this.userData.businessUnit || this.domain.accessType == "V" || !this.domain.accessType) {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
            if (!this.domain.accessType) {
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_G_OPERATION;
                this.$state.go('error', {
                    "data": this.warningMessage
                });
            } else if (this.domain.accessType == "V") {
                this.domain.createNewDisable = true;
            }
        }
    }
}

export default OperationCodeApprovalsController;
