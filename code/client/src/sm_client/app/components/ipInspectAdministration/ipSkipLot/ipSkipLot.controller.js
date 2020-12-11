// LINT_TAG 24E645BDF932FEA7AD666BF41EF7DA8AAA4C0786509F7E3693890ADA7702C518
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class IpSkipLotController extends ComponentController {
    constructor(name, ipSkipLotService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.ipSkipLotService = ipSkipLotService;
        this.dataService = dataService;
        this.domain = ipSkipLotDomain;
        this.scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.prevState = this.$state.previousState.name;
        $log.info("IiSkipLot:", this);
        if (!this.vari) {
            this.initLanguage(this.timeout);
        }

        if (this.userData && this.userData.menuAccessMap.IPfrmIpSkipLot121.accessType == "E") {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }

        let self = this;
        this.scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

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

        if (this.objectIsEmpty(this.domain.ipGlobalSetup) || !this.prevState.includes('app.ipskiplot')) {
            this.getIpGlobalSetupParam();
        }
    }

    allowPrev() {
        return !this.domain.recordEdited && this.domain.gridVisibleItems && this.domain.gridVisibleItems.length > 1 && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return !this.domain.recordEdited && this.domain.gridVisibleItems && this.domain.gridVisibleItems.length > 1 && this.domain.currentRecordIndex < (this.domain.gridVisibleItems.length - 1);
    }

    prevRecord() {
        if (this.domain.gridVisibleItems && this.domain.gridVisibleItems.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.gridVisibleItems[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.gridVisibleItems && this.domain.gridVisibleItems.length > 1 && this.domain.currentRecordIndex < this.domain.gridVisibleItems.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.gridVisibleItems[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.gridVisibleItems && this.domain.gridVisibleItems.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.gridVisibleItems[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.gridVisibleItems && this.domain.gridVisibleItems.length > 1) {
            this.domain.currentRecordIndex = this.domain.gridVisibleItems.length - 1;
            this.setRecord(this.domain.gridVisibleItems[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.scope.$broadcast('RECORD_CHANGED');
    }

    navToQueryTab() {
        this.$state.go('app.ipskiplot.ipskiplotquery');
    }

    navToListTab() {
        this.$state.go('app.ipskiplot.ipskiplotlist');
    }

    navToFormViewTab() {
        this.$state.go('app.ipskiplot.ipskiplotformview');
    }

    createNewRecord() {
        this.domain.createRecord();
        this.scope.$broadcast('CREATE_DATA');
        this.navToFormViewTab();
    }

    cancelChanges() {
        this.domain.saveCancel();
        this.scope.$broadcast('CANCEL_CHANGES');
    }

    saveChanges() {
        this.scope.$broadcast('SAVE_DATA');
    }

    formatRecordToView(record) {
        if (record) {
            let dateFields = [ 'lastSkipDate', 'lastInspection', 'dateModified' ];

            dateFields.forEach(fieldName => {
                record[fieldName] = this.frmtDateToDate(record[fieldName]);
            });
        }

        return record;
    }

    formatRecordToSave(record) {
        if (record) {
            let dateFields = [ 'lastSkipDate', 'lastInspection', 'dateModified' ];
            let upperCaseFields = [ 'partNumber', 'operationCode', 'partRevision', 'partGroup' ];

            dateFields.forEach(fieldName => {
                record[fieldName] = this.dateToFrmtDate(record[fieldName]);
            });

            upperCaseFields.forEach(fieldName => {
                record[fieldName] = this.isNullOrEmpty(record[fieldName]) ? "" : record[fieldName].toUpperCase();
            });
        }

        return record;
    }

    openDeleteConfirmModal() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_SELECTED_SKIP_LOT_RECORD"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteIpSkipLotRecord();
            }
        });
    }

    deleteIpSkipLotRecord() {
        let params = {
            "newRecord":       false,
            "ipSkipLotRecord": angular.copy(this.formatRecordToSave(this.domain.currentSelectedRecord)),
            "businessUnit":    this.userData.businessUnit
        };
        params.ipSkipLotRecord.rStatus = "I";

        this.ipSkipLotService.saveOrUpdateIpSkipLot(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.gridVisibleItems.splice(this.domain.currentRecordIndex, 1);
                this.domain.originalGridData = this.domain.originalGridData.filter(item => !angular.equals(item, this.domain.currentSelectedRecord));
                if (this.domain.gridVisibleItems.length == 0) {
                    this.domain.currentRecordIndex = 0;
                    this.setRecord({});
                } else if (this.domain.currentRecordIndex == this.domain.gridVisibleItems.length) {
                    this.domain.currentRecordIndex--;
                    this.setRecord(this.domain.gridVisibleItems[this.domain.currentRecordIndex]);
                } else {
                    this.setRecord(this.domain.gridVisibleItems[this.domain.currentRecordIndex]);
                }
                this.domain.createMapSource();
                this.domain.saveCancel();
            }
        });
    }

    getIpGlobalSetupParam() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.ipSkipLotService.getIpGlobalSetupParam(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.ipGlobalSetup = (data.ipSetup) ? data.ipSetup : {};
            }
        });
    }
}

export default IpSkipLotController;
