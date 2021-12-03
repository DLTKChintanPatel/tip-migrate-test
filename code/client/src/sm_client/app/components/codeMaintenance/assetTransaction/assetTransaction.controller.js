// LINT_TAG 6452BD470929ECAB18A1B7CAAED00FB8A26812325FFB094D182BE1404C82F580
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class AssetTransactionController extends CodeMaintenanceController {
    constructor(assettransactionservice, dataService, $state, assettransactiondomain, $stateParams, $q, $scope) {
        super('assetTransaction', dataService, assettransactiondomain, $state, $stateParams, $q, $scope);
        this.domain = assettransactiondomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.assetTransactionService = assettransactionservice;
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        super.activate();

        let self = this;
        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', () => {
            $log.info("OperationCodeController tip:logout");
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

    triggerSave() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveData(params) {
        if (params.gtTransRecordDTO.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', params.gtTransRecordDTO.workOrder);
        }
        if (params.gtTransRecordDTO.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', params.gtTransRecordDTO.workCenter);
        }
        if (params.gtTransRecordDTO.customerName) {
            this.dataService.addMRUEntry('customerNumberMRU', params.gtTransRecordDTO.customerName);
        }
        this.saveUpdateAssetTransaction(params)
            .then(data => {
                $log.info('saveUpdateAssetTransaction: ', data);
                if (data) {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessAssetTransactionFormView').modal('show');
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, data.gtTransRecord);
                        }
                        this.domain.originalGridData.push(data.gtTransRecord);
                        data.gtTransRecord.outDate = this.frmtDateToDate(data.gtTransRecord.outDate);
                        data.gtTransRecord.inDate = this.frmtDateToDate(data.gtTransRecord.inDate);
                        data.gtTransRecord.dueDate = this.frmtDateToDate(data.gtTransRecord.dueDate);
                        data.gtTransRecord.contractAuthDate = this.frmtDateToDate(data.gtTransRecord.contractAuthDate);
                        data.gtTransRecord.contractDate = this.frmtDateToDate(data.gtTransRecord.contractDate);
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = data.gtTransRecord;
                        this.domain.currentSelectedRecord = data.gtTransRecord;
                        //this.domain.viewOnly = true;
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('RECORD_CHANGED');
                    }
                }
            });
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.segmentScope.$broadcast('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.segmentScope.$broadcast('CANCEL_DATA');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment() {
        let params = {
            "isNew":        false,
            "businessUnit": this.userData.businessUnit,
            "category":     this.domain.currentSelectedRecord.category,
            "categoryDesc": this.domain.currentSelectedRecord.categoryDesc,
            "status":       "I"
        };

        this.deleteAssetTransaction(params)
            .then(data => {
                $log.info('deleteAssetTransaction: ', data);
                if (data) {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessAssetTransactionFormView').modal('show');
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1);
                        }
                        if (this.domain.currentGridResults.length > 0) {
                            this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                            if (this.domain.currentRecordIndex == 0) {
                                this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                            } else {
                                this.domain.currentRecordIndex--;
                                this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                            }
                            this.domain.saveCancel();
                            this.segmentScope.$broadcast('DELETE_DATA');
                        } else {
                            this.domain.currentSelectedRecord = null;
                            this.domain.saveCancel();
                            this.navToQueryTab();
                        }
                    }
                }
            });
    }

    reactivateSegment() {
        let params = {
            "isNew":        false,
            "businessUnit": this.userData.businessUnit,
            "category":     this.domain.currentSelectedRecord.category,
            "categoryDesc": this.domain.currentSelectedRecord.categoryDesc,
            "status":       "A"
        };
        this.deleteAssetTransaction(params)
            .then(data => {
                $log.info('deleteAssetTransaction: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessAssetTransaction').modal('show');
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index != -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    if (this.domain.currentGridResults.length > 0) {
                        this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('DELETE_DATA');
                    } else {
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            });
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev() {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1)) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.assettransaction.assettransactiongridview');
    }

    navToQueryTab() {
        this.$state.go('app.assettransaction.assettransactionquery');
    }

    navToFormViewTab() {
        this.$state.go('app.assettransaction.assettransactionformview');
    }

    convertCheckbox(value) {
        if (value == true) {
            return 'T';
        } else if (value == false) {
            return 'F';
        } else {
            return null;
        }
    }

    saveUpdateAssetTransaction(params) {
        return this.dataService.saveUpdateAssetTransaction(params).then(result => result.data);
    }

    deleteAssetTransaction(params) {
        return this.dataService.deleteAssetTransaction(params).then(result => result.data);
    }
}

export default AssetTransactionController;
