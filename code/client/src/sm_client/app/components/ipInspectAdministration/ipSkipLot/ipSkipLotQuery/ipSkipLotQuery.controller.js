// LINT_TAG 93E5E378672DCECA160D141837C824306311368E740AB1B63D87D4B06BD40141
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
            "partNumber":     this.domain.queryData.partNumber ? this.domain.queryData.partNumber : null,
            "operationCode":  this.domain.queryData.operationCode ? this.domain.queryData.operationCode : null,
            "partRevision":   this.domain.queryData.partRevision ? this.domain.queryData.partRevision : null,
            "partGroup":      this.domain.queryData.partGroup ? this.domain.queryData.partGroup : null,
            "lotsSkipped":    this.domain.queryData.lotsSkipped ? this.domain.queryData.lotsSkipped : null,
            "lastSkipDate":   this.dateToFrmtDate(this.domain.queryData.lastSkipDate),
            "lastInspection": this.dateToFrmtDate(this.domain.queryData.lastInspection),
            "qualLotsReq":    this.domain.queryData.qualLotsReq ? this.domain.queryData.qualLotsReq : null,
            "overrideDays":   this.domain.queryData.overrideDays ? this.domain.queryData.overrideDays : null,
            "rStatus":        this.domain.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit,
        };
        this.ipSkipLotQueryService.getIpSkipLotList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.ipSkipLotList;
                this.domain.currentRecordIndex = null;
                this.domain.currentSelectedRecord = null;
                this.navToListTab();
            }
        });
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
