// LINT_TAG FAD9871005DBF28DADB4BD3DFF8136AA4414CE5B390E3AAC395B3B2E5E34E658
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class RepairController extends CodeMaintenanceController {
    constructor(repairservice, dataService, $state, repairdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('repair', dataService, repairdomain, $state, $stateParams, $q, $scope);
        this.domain = repairdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.repairService = repairservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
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
            "repairCode":   record.repairCode,
            "repairDesc":   record.repairDesc,
            "businessUnit": this.userData.businessUnit,
            "status":       "A"
        };

        this.saveUpdateRepair( params )
            .then(data => {
                $log.info('saveUpdateRepair: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessrepairFormView').modal('show');
                } else {
                    if (this.domain.newRecord == true) {
                        this.domain.originalGridData.push(data);
                        this.domain.currentRecordIndex = (this.domain.originalGridData.length - 1);
                        this.domain.currentSelectedRecord = data;
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex].repairCode   = data.repairCode;
                        this.domain.originalGridData[this.domain.currentRecordIndex].repairDesc   = data.repairDesc;
                        this.domain.originalGridData[this.domain.currentRecordIndex].revisedBy   = data.revisedBy;
                        this.domain.originalGridData[this.domain.currentRecordIndex].dateRevised   = data.dateRevised;
                    }
                    this.domain.currentSelectedRecord.repairCode = data.repairCode;
                    this.domain.currentSelectedRecord.repairDesc = data.repairDesc;
                    this.domain.currentSelectedRecord.revisedBy = data.revisedBy;
                    this.domain.currentSelectedRecord.dateRevised = data.dateRevised;
                    //this.domain.viewOnly = true;
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('RECORD_CHANGED');
                }
            } );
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
            "repairCode":   this.domain.currentSelectedRecord.repairCode,
            "repairDesc":   this.domain.currentSelectedRecord.repairDesc,
            "businessUnit": this.userData.businessUnit,
            "status":       "I"
        };

        this.deleteRepair( params )
            .then( data => {
                $log.info( 'deleteRepair: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessrepairFormView').modal('show');
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length == 0) {
                        this.domain.deleteOrReactivateDataFinished = true;
                        this.navToQueryTab();
                    }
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
            } );
    }

    reactivateSegment() {
        let params = {
            "isNew":        false,
            "repairCode":   this.domain.currentSelectedRecord.repairCode,
            "repairDesc":   this.domain.currentSelectedRecord.repairDesc,
            "businessUnit": this.userData.businessUnit,
            "status":       "A"
        };

        this.deleteRepair( params )
            .then( data => {
                $log.info( 'deleteRepair: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessrepairFormView').modal('show');
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length == 0) {
                        this.domain.deleteOrReactivateDataFinished = true;
                        this.navToQueryTab();
                    }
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
            } );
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

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.repair.repairlist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.repair.repairquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.repair.repairformview');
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

    saveUpdateRepair(params) {
        return this.dataService.saveUpdateRepair(params).then(result => result.data);
    }
    deleteRepair(params) {
        return this.dataService.deleteRepair(params).then(result => result.data);
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].REPAIR);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default RepairController;
