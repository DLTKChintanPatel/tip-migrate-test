// LINT_TAG 8943A3AF656C8733B40C23203E0156D8DFF45A6086010C607BDBD001618CE050
'use strict';
import $log from 'hlog';
import IpSkipLotController from '../ipSkipLot.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';

class IpSkipLotQueryController extends IpSkipLotController {
    constructor(ipSkipLotQueryService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, ipSkipLotService, messageDialogBoxService) {
        super("ipSkipLotQuery", ipSkipLotService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.ipSkipLotQueryService = ipSkipLotQueryService;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");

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
        let dateFields = [ 'lastSkipDate', 'lastInspection' ];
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

        if (params.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', params.partNumber);
        }

        this.ipSkipLotQueryService.getIpSkipLotList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.firstLoad = true;
                this.domain.originalGridData = data.ipSkipLotList;
                this.domain.currentRecordIndex = null;
                this.domain.currentSelectedRecord = null;

                if (this.domain.originalGridData && this.domain.originalGridData.length == 1) {
                    this.domain.currentSelectedRecord = angular.copy(this.domain.originalGridData[0]);
                    this.navToFormViewTab();
                } else {
                    this.navToListTab();
                }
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
