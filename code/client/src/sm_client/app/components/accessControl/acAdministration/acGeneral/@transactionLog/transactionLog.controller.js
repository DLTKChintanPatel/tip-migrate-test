// LINT_TAG B7C3E3C26CDD45D2494F63AC3BD4C29A99DEADD5A1FFF38C286EEC85B3A427D6
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class TransactionLogController extends ComponentController {
    constructor(name, transactionLogService, dataService, $state, transactionLogDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = transactionLogDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.transactionLogService = transactionLogService;
        this.vari = this.dataService.returnLanguage();
        console.log("Keyword:", this);
        // if (!this.vari) {
        //     this.initLanguage($timeout);
        // }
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
        // let accessType = this.userData.menuAccessMap.ACfrmGKeywords330.accessType;
        // if(accessType == 'E') {
        //     this.readOnly = false;
        // } else {
        //     this.readOnly = true;
        // }
        if (this.userData.menuAccessMap.DMfrmGKeyword649) {
            if (this.userData.menuAccessMap.DMfrmGKeyword649.accessType == "E") {
                this.domain.viewOnly = false;
                this.domain.createNewDisable = false;
            } else if (this.userData.menuAccessMap.DMfrmGKeyword649.accessType == "V") {
                this.domain.viewOnly = true;
                this.domain.createNewDisable = true;
            }
        }
        if (!this.vari) {
            this.initLanguage($timeout);
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentKeywordGridResults && this.domain.currentKeywordGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentKeywordGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentKeywordGridResults && this.domain.currentKeywordGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentKeywordGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentKeywordGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentKeywordGridResults && this.domain.currentKeywordGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentKeywordGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentKeywordGridResults && this.domain.currentKeywordGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentKeywordGridResults.length - 1;
            this.setRecord(this.domain.currentKeywordGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('DEPARTMENT_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    reactivateSelectedRecord() {
        let params = angular.copy(this.domain.currentSelectedRecord);
        params.rstatus = "I";
        params.isDeleted = true;

        this.dataService.saveKeywodFormView(params).then(data => {
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let warningMessage = this.getVariMessage(data.data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
            .then(response => {
                if (response === "Ok") {
                    this.removeFromGrid();
                }
            });  
            }
        });
    }

    deleteSelectedRecord() {
        let params = angular.copy(this.domain.currentSelectedRecord);
        params.rstatus = "A";
        params.isDeleted = true;

        this.dataService.saveKeywodFormView(params).then(data => {
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else { 
               let warningMessage = this.getVariMessage(data.data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
            .then(response => {
                if (response === "Ok") {
                    this.removeFromGrid();
                }
            });
            }
        });
    }

    removeFromGrid() {
        this.domain.currentKeywordGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(keywordRecord => !angular.equals(keywordRecord,this.domain.currentSelectedRecord));
        if (this.domain.currentKeywordGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentKeywordGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentKeywordGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentKeywordGridResults[this.domain.currentRecordIndex]);
        }
        this.segmentScope.$broadcast('DELETE_DEPARTMENT_RECORD');
    }

    createNewKeyword() {
        this.domain.newRecord = true;
        this.$state.go('app.keyword.keywordformview');
        this.segmentScope.$broadcast('CREATE_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.segmentScope.$broadcast('CANCEL_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_CHANGES');
    } 

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if( this.domain.recordEdited ) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

export default TransactionLogController;
