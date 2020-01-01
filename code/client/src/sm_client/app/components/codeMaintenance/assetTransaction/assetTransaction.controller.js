// LINT_TAG 1DB517538A816701BDAF32216BB33A83BE31D042D8B774797686EA0A86A7C21A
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

        //this screen is always just read only
        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = true;
        } else {
            this.domain.viewOnly = true;
        }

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

    saveData(record) {
        let params = {
            "isNew":        this.domain.newRecord,
            "businessUnit": this.userData.businessUnit,
            "category":     record.category,
            "categoryDesc": record.categoryDesc,
            "status":       "A"
        };
        this.saveUpdateAssetTransaction(params)
            .then(data => {
                $log.info('saveUpdateAssetTransaction: ', data);
                if (data) {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessAssetTransactionFormView').modal('show');
                    } else {
                        if (this.domain.newRecord == true) {
                            //this.domain.originalGridData.push(data.assetRecord);
                            this.domain.originalGridData.push(data.category);
                            this.domain.originalGridData.push(data.categoryDesc);
                            this.domain.currentRecordIndex = (this.domain.originalGridData.length - 1);
                        } else {
                            this.domain.originalGridData[this.domain.currentRecordIndex].category = data.category;
                            this.domain.originalGridData[this.domain.currentRecordIndex].categoryDesc = data.categoryDesc;
                        }
                        this.domain.currentSelectedRecord.category = data.category;
                        this.domain.currentSelectedRecord.categoryDesc = data.categoryDesc;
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
                        this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                        if (this.domain.originalGridData.length > 0) {
                            if (this.domain.currentRecordIndex == 0) {
                                this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                            } else {
                                this.domain.currentRecordIndex--;
                                this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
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
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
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
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev() {
        return (this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.originalGridData.length - 1)) ? true : false;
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
