// LINT_TAG A66F57B8C48176B078D9B01C8E01500C8AD1B6F960AE2FEB39E9023213C293A9
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class AssetCategoryController extends CodeMaintenanceController {
    constructor(assetcategoryservice, dataService, $state, assetcategorydomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('assetCategory', dataService, assetcategorydomain, $state, $stateParams, $q, $scope);
        this.domain = assetcategorydomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.assetCategoryService = assetcategoryservice;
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

    saveData(record) {
        let params = {
            "isNew":        this.domain.newRecord,
            "businessUnit": this.userData.businessUnit,
            "category":     record.category,
            "categoryDesc": record.categoryDesc || "",
            "status":       "A"
        };
        this.saveUpdateAssetCategory(params)
            .then(data => {
                $log.info('saveUpdateAssetCategory: ', data);
                if (data.message) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].ASSET_CATEGORY);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let assetCategory = data;
                    assetCategory.dateRevised = this.frmtDateToDate(assetCategory.dateRevised);
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(assetCategory);
                        this.domain.currentGridResults.push(assetCategory);
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, assetCategory);
                        }
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = assetCategory;
                    }
                    this.domain.currentSelectedRecord = assetCategory;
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
            "isNew":        false,
            "businessUnit": this.userData.businessUnit,
            "category":     this.domain.currentSelectedRecord.category,
            "categoryDesc": this.domain.currentSelectedRecord.categoryDesc,
            "status":       "I"
        };

        this.deleteAssetCategory(params)
            .then(data => {
                $log.info('deleteAssetCategory: ', data);
                if (data.message) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].ASSET_CATEGORY);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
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
        this.deleteAssetCategory(params)
            .then(data => {
                $log.info('deleteAssetCategory: ', data);
                if (data.message) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].ASSET_CATEGORY);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            });
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.currentGridResults.length > 0) {
            this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
            this.domain.saveCancel();
            this.segmentScope.$broadcast('DELETE_DATA');
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = null;
            this.domain.saveCancel();
            this.navToQueryTab();
        }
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
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.assetcategory.assetcategorylist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.assetcategory.assetcategoryquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.assetcategory.assetcategoryformview');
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

    saveUpdateAssetCategory(params) {
        return this.dataService.saveUpdateAssetCategory(params).then(result => result.data);
    }

    deleteAssetCategory(params) {
        return this.dataService.deleteAssetCategory(params).then(result => result.data);
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].ASSET_CATEGORY);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default AssetCategoryController;
