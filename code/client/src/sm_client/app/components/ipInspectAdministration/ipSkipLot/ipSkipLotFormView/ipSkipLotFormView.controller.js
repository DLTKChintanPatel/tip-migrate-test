// LINT_TAG D6F6D96BC99AAB77EEEDA79285C65FA3F1D993DA58BA8225E0FA0474964DF106
'use strict';
import $log from 'hlog';
import IpSkipLotController from '../IpSkipLot.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';

class IpSkipLotFormViewController extends IpSkipLotController {
    constructor(ipSkipLotFormViewService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, ipSkipLotService, messageDialogBoxService) {
        super("ipSkipLotFormView", ipSkipLotService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.ipSkipLotFormViewService = ipSkipLotFormViewService;

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddFormVieweners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        let self = this;

        this.record = {};
        if (!this.domain.newRecord && this.domain.currentSelectedRecord) {
            this.record = this.formatRecordToView(this.domain.currentSelectedRecord);
        }

        $scope.$on('CREATE_DATA', function () {
            self.createNewIpSkipLotRecord();
        });

        $scope.$on('SAVE_DATA', function () {
            self.saveData();
        });

        $scope.$on('CANCEL_CHANGES', function () {
            self.record = self.formatRecordToView(self.domain.currentSelectedRecord);
        });

        $scope.$on('RECORD_CHANGED', function () {
            self.record = self.formatRecordToView(self.domain.currentSelectedRecord);
        });
    }

    createNewIpSkipLotRecord() {
        this.record = {
            "qualLotsReq":  1,
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit,
        };

        let nullableFields = [ "partNumber", "operationCode", "partRevision", "partGroup", "lotsSkipped", "qualLotsCompl", "currentSkipped", "lastInspection", "overrideDays", "lastSkipDate", "revision", "dateModified", "whoModified" ];

        nullableFields.forEach(fieldName => {
            this.record[fieldName] = null;
        });
    }

    saveData() {
        let recordToSave = this.formatRecordToSave(this.record);
        if (this.validateIpSkipLot(this.record)) {
            this.saveUpdateIpSkipLotRecord(recordToSave);
        }
    }

    validateIpSkipLot(record) {
        let valid = true;
        let errFields = [];

        if (record) {
            if (this.isNullOrUndefined(record.partNumber) && this.isNullOrUndefined(record.partGroup)) {
                if (this.isNullOrUndefined(record.partNumber)) {
                    errFields.push(this.getVariMessage('PART_NUMBER'));
                } else {
                    errFields.push(this.getVariMessage('PART_GROUP'));
                }
                valid = false;
            }
            if (this.isNullOrUndefined(record.lotsSkipped)) {
                errFields.push(this.getVariMessage('NUMBER_OF_LOTS_TO_SKIP'));
                valid = false;
            }
        }

        if (!valid) {
            let fields = errFields[0];
            for (let i = 1; i < errFields.length; ++i) {
                fields = fields + ', ' + errFields[i];
            }

            let message = this.getVariMessage('ENTER_VALID_VARIABLE');
            message = message.replace('%1%', fields);

            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        }

        return valid;
    }

    saveUpdateIpSkipLotRecord(record) {
        let params = {
            "newRecord":       this.domain.newRecord,
            "ipSkipLotRecord": record ? record : {},
            "businessUnit":    this.userData.businessUnit
        };

        this.ipSkipLotService.saveOrUpdateIpSkipLot(params).then(data => {
            if (data.message) {
                let message = data.message;
                if (message == 'CAN_NOT_CREATE_SKIP_LOT_RECORD_IN_LBU_USING_PART_GROUP_FROM_MBU' || message == 'DUPLICATE_PART_GROUP') {
                    this.focusInputFieldAfterShowingWarning(message, 'skipLotPartGroup');
                } else if (message == 'CAN_NOT_CREATE_SKIP_LOT_RECORD_IN_LBU_USING_PART_NUMBER_FROM_MBU') {
                    this.focusInputFieldAfterShowingWarning(message, 'skipLotPartNumber');
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.domain.currentSelectedRecord = data.ipSkipLotRecord;
                if (this.domain.newRecord == true) {
                    this.domain.originalGridData.push(data.ipSkipLotRecord);
                    this.domain.currentRecordIndex = (this.domain.originalGridData.length - 1);
                } else {
                    this.domain.originalGridData[this.domain.currentRecordIndex] = data.ipSkipLotRecord;
                }
                this.domain.saveCancel();
                this.scope.$broadcast('RECORD_CHANGED');
            }
        });
    }

    openPartNumberFindForm() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(rowData) {
        angular.element('#partNumberQuery').modal('hide');
        if (rowData && rowData[0].partNumber) {
            this.clearPartGroup();
            this.record.partNumber = rowData[0].partNumber;
        }
    }

    openOperationFindForm() {
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.unsetAll = true;
        openOperationFindForm(this, findFormParams);
        setTimeout(() => {
            angular.element("#OperationFind").modal("show");
        }, 0);
    }

    selectOperationFind(selectRow) {
        angular.element("#OperationFind").modal("hide");
        if (selectRow && selectRow.length > 0) {
            this.clearPartGroup();
            this.record.operationCode = selectRow[0].operationCode;
        }
    }

    openPartGroupFindForm() {
        angular.element('#partGroupQuery').modal('show');
        openPartGroupFindForm(this);
    }

    partGroupFindFormGridClickOK(selectedRow) {
        angular.element('#partGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].partGroup) {
            this.partGroupChanged();
            this.record.partGroup = selectedRow[0].partGroup;
        }
    }

    clearPartGroup() {
        this.record.partGroup = "";
        this.domain.recordIsEdited();
    }

    partGroupChanged() {
        this.record.partNumber = "";
        this.record.operationCode = "";
        this.record.partRevision = "";
        this.domain.recordIsEdited();
    }

    focusInputFieldAfterShowingWarning(message, focusId) {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK).then(resp => {
            if (focusId) {
                $('#' + focusId).focus();
            }
        });
    }
}

export default IpSkipLotFormViewController;
