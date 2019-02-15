// LINT_TAG A24C93A440141372B1D5A6E927CD0DB7BACC966D59145A99E6D0904E4FCF1F10
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class GTMasterController extends CodeMaintenanceController {
    constructor(gtmasterservice, dataService, $state, gtmasterdomain, $stateParams, $q, $scope) {
        super('gtMaster', dataService, gtmasterdomain, $state, $stateParams, $q, $scope);
        this.domain = gtmasterdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.gtMasterService = gtmasterservice;
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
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
            isNew: this.domain.newRecord,
            businessUnit: this.userData.businessUnit,
            category: record.category,
            categoryDesc: record.categoryDesc,
            status: "A"
        }
            this.saveUpdateGTMaster(params)
            .then(data => {
                $log.info('saveUpdateGTMaster: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterFormView').modal('show');
                } else {
                    if (this.domain.newRecord == true) {
                        //this.domain.originalGridData.push(data.assetRecord);
                        this.domain.originalGridData.push(data.category);
                        this.domain.originalGridData.push(data.categoryDesc);
                        this.domain.currentRecordIndex = (this.domain.originalGridData.length - 1);
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex].category   = data.category;
                        this.domain.originalGridData[this.domain.currentRecordIndex].categoryDesc   = data.categoryDesc;
                    }
                    this.domain.currentSelectedRecord.category = data.category;
                    this.domain.currentSelectedRecord.categoryDesc = data.categoryDesc;
                     //this.domain.viewOnly = true;
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('RECORD_CHANGED');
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
        this.getGtType().then(() => {
            this.navToFormViewTab();
            this.segmentScope.$broadcast('CREATE_DATA');
        })
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    getGtType() {
        let params = {
            gtType: this.userData.gtData.gtype,
            businessUnit: this.userData.businessUnit
        }
        return this.dataService.getGtType(params)
            .then(data => {
                data = angular.copy(data.data);
                $log.info('deleteReactiveGtMaster: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterFormView').modal('show');
                } else {
                    this.userData.gtData.gtTypeObj = data.gtType;
                }
            })
    }

    deleteSegment() {

        let params = {
            isNew: false,
            businessUnit: this.userData.businessUnit,
            category: this.domain.currentSelectedRecord.category,
            categoryDesc: this.domain.currentSelectedRecord.categoryDesc,
            status: "I"
        }

        this.deleteReactiveGtMaster(params)
            .then(data => {
                $log.info('deleteReactiveGtMaster: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterFormView').modal('show');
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

    reactivateSegment() {

        let params = {
            isNew: false,
            businessUnit: this.userData.businessUnit,
            category: this.domain.currentSelectedRecord.category,
            categoryDesc: this.domain.currentSelectedRecord.categoryDesc,
            status: "A"
        }
        this.deleteReactiveGtMaster(params)
            .then(data => {
                $log.info('deleteReactiveGtMaster: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMaster').modal('show');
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
        this.$state.go('app.codemaintenance.gtmaster.gtmasterlist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.gtmaster.gtmasterquery');
    }

    navToFormViewTab() {
        this.$state.go('app.gtmaster.gtmasteridentification');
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

    saveUpdateGTMaster(params) {
        return this.dataService.saveUpdateGTMaster(params).then(result => result.data);
    }

    deleteReactiveGtMaster(params) {
        return this.dataService.deleteReactiveGtMaster(params).then(result => result.data);
    }
}

export default GTMasterController;
