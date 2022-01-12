// LINT_TAG 773B9EBCA2019BDCCB516C2869A37A460CB7C01172A638ADEBA505A1EC6B2E0D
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
        this.$scope = $scope;
        $scope.$on('OPERATION_RECORD_CHANGED', (event, arg) => {
            setTimeout(()=>{
                $scope.$broadcast("APPROVAL_PARENT_RECORD_CHANGED");
            }, 0);
            this.viewOnlyCheck();
        });

        $scope.$on('DELETE_OPERATION_CODE', () => {
            this.deleteOperationCode();
        });

        this.viewOnlyCheck();
    }

    viewOnlyCheck() {
        this.screenIsViewOnly = !this.domain.isRecordEditableBasedOnOpMethod();
        if (this.domain.currentSelectedOperationRecord.rstatus == "I" || this.domain.currentSelectedOperationRecord.businessUnit != this.userData.businessUnit || this.domain.accessType == "V" || !this.domain.accessType || (!this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode") && this.domain.currentSelectedOperationRecord.planNumber)
        || this.viewOnlyCheckForMfgPlan()) {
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

    refreshParentData() {
        let params = {
            "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
            "planNumber":    this.domain.currentSelectedOperationRecord.planNumber,
            "planRevision":  this.domain.currentSelectedOperationRecord.planRevision,
            "businessUnit":  this.domain.currentSelectedOperationRecord.businessUnit,
        };
        this.dataService.getOperationCodeByPlanAndOperation(params).then(result => result.data).then(data => {
            if (data.message) {
                console.log(data.message);
            } else {
                let gOperation = data.gOperation;
                angular.merge(this.domain.currentSelectedOperationRecord, gOperation);
                this.$scope.$broadcast("APPROVAL_PARENT_RECORD_CHANGED");
            }
        });
    }
}

export default OperationCodeApprovalsController;
