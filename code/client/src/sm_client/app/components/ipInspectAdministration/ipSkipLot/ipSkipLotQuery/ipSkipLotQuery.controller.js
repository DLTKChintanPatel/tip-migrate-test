// LINT_TAG 9142AD106E181C6E7A90F0F6E177A99A55EBF51CEABC2F06ED483B326ACB73EA
'use strict';
import $log from 'hlog';
import IpSkipLotController from '../IpSkipLot.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';

class IpSkipLotQueryController extends IpSkipLotController {
    constructor(ipSkipLotQueryService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, ipSkipLotService, messageDialogBoxService) {
        super("ipSkipLotQuery", ipSkipLotService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.ipSkipLotQueryService = ipSkipLotQueryService;

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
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
    }

    clearQuery() {
        this.domain.active = true;
        this.domain.queryData = {};
    }

    querySkipLotList() {
        let params = {
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
        };

        let numFields = [ 'lotsSkipped', 'qualLotsReq', 'overrideDays', 'currentSkipped', 'qualLotsCompl' ];
        let dateFields = [ 'lastSkipDateFrom', 'lastSkipDateTo', 'lastInspectionFrom', 'lastInspectionTo' ];
        let upperCaseFields = [ 'partNumber', 'operationCode', 'partRevision', 'partGroup' ];

        numFields.forEach(fieldName => {
            params[fieldName] = this.domain.queryData[fieldName];
        });

        dateFields.forEach(fieldName => {
            params[fieldName] = this.dateToFrmtDate(this.domain.queryData[fieldName]);
        });

        upperCaseFields.forEach(fieldName => {
            params[fieldName] = this.isNullOrEmpty(this.domain.queryData[fieldName]) ? null : this.domain.queryData[fieldName].toUpperCase();
        });

        if (this.validateDates()) {
            this.ipSkipLotQueryService.getIpSkipLotList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.firstLoad = true;
                    this.domain.originalGridData = data.ipSkipLotList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            });
        }
    }

    validateDates() {
        let isValid = true;
        if ((this.validateDateRange(this.domain.queryData.lastSkipDateFrom, this.domain.queryData.lastSkipDateTo) < 0) ||
             this.validateDateRange(this.domain.queryData.lastInspectionFrom, this.domain.queryData.lastInspectionTo) < 0) {
            isValid = false;
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK);
        }

        return isValid;
    }

    // TODO: will move to component.controller.js
    validateDateRange(dateFrom, dateTo) {
        if (!dateFrom || !dateTo) {
            return 1;
        }
        const _MS_PER_DAY = 1000 * 60 * 60 * 24;
        const utc1 = Date.UTC(dateFrom.getFullYear(), dateFrom.getMonth(), dateFrom.getDate());
        const utc2 = Date.UTC(dateTo.getFullYear(), dateTo.getMonth(), dateTo.getDate());

        return Math.floor((utc2 - utc1) / _MS_PER_DAY);
    }

    openPartNumberFindForm() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(rowData) {
        angular.element('#partNumberQuery').modal('hide');
        if (rowData && rowData[0].partNumber) {
            this.domain.queryData.partNumber = rowData[0].partNumber;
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
            this.domain.queryData.operationCode = selectRow[0].operationCode;
        }
    }

    openPartGroupFindForm() {
        angular.element('#partGroupQuery').modal('show');
        openPartGroupFindForm(this);
    }

    partGroupFindFormGridClickOK(selectedRow) {
        angular.element('#partGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].partGroup) {
            this.domain.queryData.partGroup = selectedRow[0].partGroup;
        }
    }

    clearPartGroup() {
        this.domain.queryData.partGroup = "";
    }

    partGroupChanged() {
        this.domain.queryData.partNumber = "";
        this.domain.queryData.operationCode = "";
        this.domain.queryData.partRevision = "";
    }
}

export default IpSkipLotQueryController;
