// LINT_TAG D13EB6E84DFBE8F518A4EE285363F5383240B306876898942485E760E7D3746C
'use strict';
import $log from 'hlog';
import SupplierManagementController from '../supplierManagement.controller';

class LetterDistributionController extends SupplierManagementController {
    constructor(name, letterDistributionService, dataService, $state, letterDistributionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, suppliermanagementdomain) {
        super(name, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout);
        this.domain = letterDistributionDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.letterDistributionService = letterDistributionService;
        this.vari = this.dataService.returnLanguage();
        console.log("LetterDistribution:", this);
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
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

        $scope.$on('LETTER_DISTRIBUTION_GET_SETUP_DATA', (event) => {
            this.getSetupData();
        });

        this.applyMenuItemAccess();
    }
    //TODO: incorporate menutItemAccess centrally
    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (!this.userData.menuAccessMap.SRfrmSRMonthlyLetter35) {
            this.warningMessage = "You are not authorized to access Corrective Action at status 'NEW'.";
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.userData.restrictSupplier || this.userData.menuAccessMap.SRfrmSRMonthlyLetter35.accessType != 'E') {
            this.setScreenViewOnly();
        }
    }

    /**Set scrren in view only mode */
    setScreenViewOnly() {
        this.domain.readOnly = true;
    }

    getSetupData() {
        let params = this.getParamBase();
        this.letterDistributionService.getLetterSetupTypes(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.domain.letterSetupTypeList = data.letterSetupList;
                $log.info('RESULTS: ', this.domain.letterSetupTypeList);
                this.domain.letterSetupTypeList.sort((a, b) => (a.configName > b.configName) ? 1 : -1);
            });

        this.letterDistributionService.getSupplierTypeList(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.domain.supplierTypeList = data.srVendorTypeList;
                $log.info('RESULTS: ', this.domain.supplierTypeList);

                let blankSupplierType = this.domain.supplierTypeList.find(item => item.vendorType == "" && item.vendorTypeDesc == "");
                if (this.objectIsEmpty(blankSupplierType)) {
                    this.domain.supplierTypeList.push({ "vendorType": "", "vendorTypeDesc": "" });
                }

                this.domain.supplierTypeList.sort((a, b) => (a.vendorTypeDesc > b.vendorTypeDesc) ? 1 : -1);
                this.domain.queryData.supplierType = this.domain.supplierTypeList[0];
            });

        this.letterDistributionService.getsrCategoryList(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.domain.srCategoryList = data.srCategoryList;
                $log.info('RESULTS: ', this.domain.srCategoryList);
                this.domain.srCategoryList.push({ "srCategory": "" });
                this.domain.srCategoryList.sort((a, b) => (a.srCategory > b.srCategory) ? 1 : -1);
            });
    }

    getParamBase() {
        return {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "moduleType":   "SR"
        };
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentLetterDistributionGridResults && this.domain.currentLetterDistributionGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentLetterDistributionGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentLetterDistributionGridResults && this.domain.currentLetterDistributionGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentLetterDistributionGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentLetterDistributionGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentLetterDistributionGridResults && this.domain.currentLetterDistributionGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentLetterDistributionGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentLetterDistributionGridResults && this.domain.currentLetterDistributionGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentLetterDistributionGridResults.length - 1) {
            this.domain.currentRecordIndex = this.domain.currentLetterDistributionGridResults.length - 1;
            this.setRecord(this.domain.currentLetterDistributionGridResults[this.domain.currentRecordIndex]);
        }
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.currentRecordIndex != 0 && this.domain.currentLetterDistributionGridResults.length;
    }

    allowNext() {
        return this.domain.saveDataDisable && this.domain.currentRecordIndex != this.domain.currentLetterDistributionGridResults.length - 1 && this.domain.currentLetterDistributionGridResults.length;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.Scope.$broadcast('LETTER_DISTRIBUTION_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].LETTER_DISTRIBUTION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "srLetterDistributionRecord": {
                            ...this.domain.currentSelectedRecord,
                            "rStatus": "A"
                        },
                        "isNew": false
                    };

                    this.letterDistributionService.deleteOrReactivateLetterDistributionRecord(params).then(data => {
                        if (data.message) {
                            let message = data.message;
                            let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.removeFromGrid();
                        }
                    });
                }
            });
    }

    deleteSelectedRecord() {
        let deletedRecord = this.domain.currentSelectedRecord;
        deletedRecord = this.checkRecordDropdowns(deletedRecord);

        let params = {
            "srLetterDistributionRecord": {
                ...deletedRecord,
                "rStatus": "I"
            },
            "isNew": false
        };

        this.letterDistributionService.deleteOrReactivateLetterDistributionRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentLetterDistributionGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(letterDistributionRecord => !angular.equals(letterDistributionRecord, this.domain.currentSelectedRecord));
        if (this.domain.currentLetterDistributionGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentLetterDistributionGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentLetterDistributionGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentLetterDistributionGridResults[this.domain.currentRecordIndex]);
        }
        this.Scope.$broadcast('DELETE_LETTER_DISTRIBUTION_RECORD');
    }

    createNewLetterDistribution() {
        this.domain.newRecord = true;
        this.$state.go('app.suppliermanagement.letterdistribution.letterdistributionformview');
        this.Scope.$broadcast('CREATE_LETTER_DISTRIBUTION_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.Scope.$broadcast('CANCEL_LETTER_DISTRIBUTION_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_LETTER_DISTRIBUTION_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    checkRecordDropdowns(deletedRecord) {
        if (deletedRecord.srCategory === null) {
            deletedRecord.srCategory = "";
        } else {
            deletedRecord.srCategory = typeof (deletedRecord.srCategory) === "object" ? deletedRecord.srCategory.srCategory : deletedRecord.srCategory;
        }

        if (deletedRecord.setupType === null) {
            deletedRecord.setupType = "";
        } else {
            deletedRecord.setupType = typeof (deletedRecord.setupType) === "object" ? deletedRecord.setupType.configName : deletedRecord.setupType;
        }

        if (deletedRecord.supplierType === null) {
            deletedRecord.supplierType = "";
        } else {
            deletedRecord.supplierType = typeof (deletedRecord.supplierType) === "object" ? deletedRecord.supplierType.vendorType : deletedRecord.supplierType;
        }

        return deletedRecord;
    }
}

export default LetterDistributionController;
