// LINT_TAG 21B1E57B5AB79CD57BE7C0E4D29E5F6E99F82D764E0B8855A3117A4173F853F8
'use strict';
import dmEscalationController from '../dmEscalation.controller';

class dmEscalationResultController extends dmEscalationController {
    constructor(dmEscalationResultService, dataService, $state, dmescalationdomain, $stateParams, $q, $scope, $location, $timeout, dmescalationservice, messageDialogBoxService) {
        super("dmEscalationFormView", dmescalationservice, dataService, $state, dmescalationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dmEscalationResultService = dmEscalationResultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.messageDialogBoxService = messageDialogBoxService;
        this.timeout = $timeout;
        this.record = this.convertStringToDate(this.domain.currentSelectedRecord);
        $scope.$on('DM_ESCALATION_RECORD_CHANGED', () => {
            this.record = this.convertStringToDate(this.domain.currentSelectedRecord);
        });
        $scope.$on('DM_ESCALATION_CANCEL_CHANGES', () => {
            this.cancelChanges();
        });
        $scope.$on('DM_ESCALATION_RECORD_SAVE', () => {
            this.saveRecord();
        });
    }

    saveRecord() {
        let params = {
            dmDocument: this.convertDateToString(this.record),
            businessUnit: this.userData.businessUnit
        };
        this.dmEscalationResultService.updateRecord(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                let dmDocument = angular.copy(data.dmDocument);
                let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                if (index != -1) {
                    this.domain.originalGridData[index] = dmDocument;
                }
                if (angular.equals(this.domain.currentGridDataResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                    this.domain.currentGridDataResults[this.domain.currentRecordIndex] = dmDocument;
                }
                this.domain.currentSelectedRecord = dmDocument;
                this.record = data.dmDocument;
                this.domain.recordEdited = false;
                this.record = this.convertStringToDate(this.domain.currentSelectedRecord);
            }
        });
    }

    cancelChanges() {
        this.domain.recordEdited = false;
        this.record = angular.copy(this.domain.currentSelectedRecord);
    }

    fieldReadOnly() {
        return this.domain.screenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRecord) || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    drilldownEscalationId() {
        this.viewInfoDrilldown(this.domain.currentSelectedRecord.lastEscLoginid, this.vari[0].LAST_ESC_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }
}

export default dmEscalationResultController;
