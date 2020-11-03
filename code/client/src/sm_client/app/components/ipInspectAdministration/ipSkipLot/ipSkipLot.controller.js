// LINT_TAG E3ED4FA78D73F5E638C4E5D159CFF291A1B62ECF410D7BBA886267C6E4E25C44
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
        $log.info("IiSkipLot:", this);
        if (!this.vari) {
            this.initLanguage(this.timeout);
        }

        if (this.userData && this.userData.menuAccessMap.IPfrmIpCriteria121.accessType == "E") {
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

        super.activate();
    }

    allowPrev() {
        return !this.domain.recordEdited && this.domain.originalGridData && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return !this.domain.recordEdited && this.domain.originalGridData && this.domain.currentRecordIndex < (this.domain.originalGridData.length - 1);
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.visibleItems[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.visibleItems[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.visibleItems[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.visibleItems[this.domain.currentRecordIndex]);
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
        this.navToFormViewTab();
        this.scope.$broadcast('CREATE_DATA');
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
            let upperCaseFields = []; // TODO:

            dateFields.forEach(fieldName => {
                record[fieldName] = this.dateToFrmtDate(record[fieldName]);
            });
        }

        return record;
    }

    saveUpdateIpSkipLotRecord(record) {
        let params = {
            "newRecord":       this.domain.newRecord,
            "ipSkipLotRecord": record,
            "businessUnit":    this.userData.businessUnit
        };

        this.ipSkipLotService.saveOrUpdateIpSkipLot(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
            "ipSkipLotRecord": this.domain.currentSelectedRecord,
            "businessUnit":    this.userData.businessUnit
        };
        params.ipSkipLotRecord.rStatus = "I";

        this.ipSkipLotService.saveOrUpdateIpSkipLot(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let originalGridIndex = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                if (originalGridIndex != -1) {
                    this.domain.originalGridData.splice(originalGridIndex, 1);
                }
                if (this.domain.originalGridData.length > 0) {
                    if (this.domain.currentRecordIndex == 0) {
                        this.domain.currentSelectedRecord = this.domain.visibleItems[this.domain.currentRecordIndex];
                    } else {
                        this.domain.currentRecordIndex--;
                        this.domain.currentSelectedRecord = this.domain.visibleItems[this.domain.currentRecordIndex];
                    }
                } else {
                    this.domain.currentSelectedRecord = null;
                    this.domain.saveCancel();
                    this.navToQueryTab();
                }
                this.domain.saveCancel();
                this.scope.$broadcast('RECORD_CHANGED');
            }
        });
    }
}

export default IpSkipLotController;
