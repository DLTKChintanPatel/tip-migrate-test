// LINT_TAG FBFC283047EE94FE6450A4910AB0A427034145931B34FC082274F0F3249ED3E4
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
class AssetCriticalitycodeController extends CodeMaintenanceController {
    constructor(assetcriticalitycodeservice, dataService, $state, assetcriticalitycodedomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('assetCriticalitycode', dataService, assetcriticalitycodedomain, $state, $stateParams, $q, $scope);
        this.domain = assetcriticalitycodedomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.assetCriticalitycodeService = assetcriticalitycodeservice;
        this.vari = this.dataService.returnLanguage();
        // this.recod= {}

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
    saveData(record) {
        let params = {
            "isNew":               this.domain.newRecord,
            "businessUnit":        this.userData.businessUnit,
            "toolCriticalityCode": record.toolCriticalityCode,
            "toolCriticalityDesc": record.toolCriticalityDesc,
            "priority":            record.priority,
            "status":              "A",
            "isDefault":           record.isDefault
        };
        this.saveUpdateAssetCriticality(params)
            .then(data => {
                $log.info('saveUpdateAssetCriticality: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessAssetCriticalityFormView').modal('show');
                } else {
                    if (this.domain.newRecord == true) {
                        this.domain.originalGridData.push( data );
                        this.domain.currentGridResults.push( data );
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                        this.domain.currentSelectedRecord = data;
                    } else {
                        this.domain.currentSelectedRecord.toolCriticalityDesc = data.toolCriticalityDesc;
                    }

                    this.domain.currentSelectedRecord.revisedBy = data.revisedBy;
                    this.domain.currentSelectedRecord.dateRevised = this.frmtDateToDate(data.dateRevised);

                    this.domain.currentSelectedRecord.isDefault = data.isDefault == "T" ? "T" : "F";
                    //this.domain.currentSelectedRecord.isDefault = data.isDefault;
                    this.domain.currentSelectedRecord.priority = data.priority;

                    if (this.domain.currentSelectedRecord.isDefault == "T") {
                        this.getAllCriticalityCodes();
                    }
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
        this.navToFormViewTab();
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment() {
        let params = {
            "isNew":               false,
            "businessUnit":        this.userData.businessUnit,
            "toolCriticalityCode": this.domain.currentSelectedRecord.toolCriticalityCode,
            "toolCriticalityDesc": this.domain.currentSelectedRecord.toolCriticalityDesc,
            "status":              "I",
            "isDefault":           this.domain.currentSelectedRecord.isDefault,
            "priority":            this.domain.currentSelectedRecord.priority,

        };

        this.deleteAssetCriticality(params)
            .then(data => {
                $log.info('deleteAssetCriticality: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessAssetCriticalityFormView').modal('show');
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

    reactivateSegment() {
        let params = {
            "isNew":               false,
            "businessUnit":        this.userData.businessUnit,
            "toolCriticalityCode": this.domain.currentSelectedRecord.toolCriticalityCode,
            "toolCriticalityDesc": this.domain.currentSelectedRecord.toolCriticalityDesc,
            "status":              "A",
            "isDefault":           "F",
            "priority":            this.domain.currentSelectedRecord.priority,
        };

        this.deleteAssetCriticality(params)
            .then(data => {
                $log.info('deleteCriticalitycode: ', data);
                // if ( data.data.message )
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessAssetCriticality').modal('show');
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
        this.$state.go('app.codemaintenance.assetcriticalitycode.assetcriticalitycodelist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.assetcriticalitycode.assetcriticalitycodequery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.assetcriticalitycode.assetcriticalitycodeformview');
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

    saveUpdateAssetCriticality(params) {
        return this.dataService.saveUpdateAssetCriticality(params).then(result => result.data);
    }

    deleteAssetCriticality(params) {
        return this.dataService.deleteAssetCriticality(params).then(result => result.data);
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].ASSET_CRITICALITY_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }

    getAllCriticalityCodes() {
        let params = {
            "status":       "A",
            "businessUnit": this.userData.businessUnit
        };

        this.assetCriticalitycodeService.listAssetCriticality(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = angular.copy(data.toolCriticalities);
                for (let item of this.domain.originalGridData) {
                    item.dateRevised = this.frmtDateToDate(item.dateRevised);
                }
                this.domain.currentGridResults = angular.copy(this.domain.originalGridData);
                this.domain.currentRecordIndex = -1;
                if (this.domain.currentSelectedRecord) {
                    for (let i = 0; i < this.domain.currentGridResults.length; ++i) {
                        if (this.domain.currentGridResults[i].businessUnit == this.domain.currentSelectedRecord.businessUnit &&
                            this.domain.currentGridResults[i].toolCriticalityCode == this.domain.currentSelectedRecord.toolCriticalityCode) {
                            this.domain.currentRecordIndex = i;
                            break;
                        }
                    }
                }
            }
        });
    }
}

export default AssetCriticalitycodeController;
