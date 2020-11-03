// LINT_TAG AA690C70376B406227BF2252704C4911F169F375A8CDF4A5D50FE0FCCF924F67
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
        if (this.domain.currentSelectedRecord) {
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
        this.domain.recordEdited = true;

        this.record = {
            "partNumber":     null,
            "operationCode":  null,
            "partRevision":   null,
            "partGroup":      null,
            "lotsSkipped":    null,
            "opCode":         null,
            "lastInspection": null,
            "qualLotsReq":    1,
            "overrideDays":   null,
            "lastSkipDate":   null,
            "rStatus":        "A",
            "businessUnit":   this.userData.businessUnit,
        };
    }

    saveData() {
        let recordToSave = this.formatRecordToSave(this.record);
        this.saveUpdateIpSkipLotRecord(recordToSave);
    }

    openPartNumberFindForm() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(rowData) {
        angular.element('#partNumberQuery').modal('hide');
        if (rowData && rowData[0].partNumber) {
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
            this.record.partGroup = selectedRow[0].partGroup;
        }
    }

    clearPartGroup() {
        this.record.partGroup = "";
    }

    partGroupChanged() {
        this.record.partNumber = "";
        this.record.operationCode = "";
        this.record.partRevision = "";
    }
}

export default IpSkipLotFormViewController;
