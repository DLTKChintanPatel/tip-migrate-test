'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class TcmWorkOrderController extends ComponentController {
    constructor(name, dataService, tcmWorkOrderDomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);

        this.Scope = $scope;
        this.dataService = dataService;
        this.domain = tcmWorkOrderDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;

        self.tcmWorkOrderGridContainer = "tcmWorkOrderGridContainer";
        self.tcmWorkOrderGridListGenericName = "tcmWorkOrderGridListGenericName";
        self.tcmWorkOrderGridCanEdit = true;

        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info('TcmWorkOrder tip:logout');
            this.removeOrAddListeners(false);
            let doLogout = this.cleanup('tip:logout');
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.activate();
    }

    // Grid Row Control (Navigation, Add, Delete)
    prevRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentTcmWorkOrderGridResults && this.domain.currentTcmWorkOrderGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;
        $log.info(this.domain.currentTcmWorkOrderGridResults);
        
        if (this.domain.currentTcmWorkOrderGridResults && this.domain.currentTcmWorkOrderGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentTcmWorkOrderGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentTcmWorkOrderGridResults && this.domain.currentTcmWorkOrderGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentTcmWorkOrderGridResults && this.domain.currentTcmWorkOrderGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentTcmWorkOrderGridResults.length - 1;
            this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.Scope.$broadcast('TCM_WORK_ORDER_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    // reactivateSelectedRecord() {
    //     let params = {
    //         gCountryCode: {
    //             ...this.domain.currentSelectedRecord,
    //             rstatus: 'A'
    //         }
    //     };

    //     this.countryCodeService.deleteOrReactivateCountryCodeRecord(params).then(data => {
    //         if (!data.success) {
    //             let warningMessage = data.message;
    //             this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //         } else {
    //             this.removeFromGrid();
    //         }
    //     });
    // }

    deleteSelectedRecord() {
        // let params = {
        //     gCountryCode: {
        //         ...this.domain.currentSelectedRecord,
        //         rstatus: 'I'
        //     }
        // };

        // this.countryCodeService.deleteOrReactivateCountryCodeRecord(params).then(data => {
        //     if (!data.success) {
        //         let warningMessage = data.message;
        //         this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        //     } else {
        //         this.removeFromGrid();
        //     }
        // });
        this.removeFromGrid();
    }

    removeFromGrid() {
        this.domain.currentTcmWorkOrderGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !angular.equals(item,this.domain.currentSelectedRecord));
        if (this.domain.currentTcmWorkOrderGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentTcmWorkOrderGridResults.length) {
            this.domain.currentRecordIndex--;
        }
        this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
    }

    createNewCountryCode() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.$state.go('app.codemaintenance.countrycode.countrycodeformview');
        this.Scope.$broadcast('CREATE_COUNTRY_CODE_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.Scope.$broadcast('CANCEL_COUNTRY_CODE_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_COUNTRY_CODE_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if (this.domain.newRecord || this.domain.recordEdited) {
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

export default TcmWorkOrderController;