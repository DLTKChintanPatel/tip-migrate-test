// LINT_TAG BD894C0E61CDD81BA0A01CA80364837F0638B95129B46BB950305E570680F210
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class ProcedureCodeController extends CodeMaintenanceController {
    constructor(procedurecodeservice, dataService, $state, procedurecodedomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('procedureCode', dataService, procedurecodedomain, $state, $stateParams, $q, $scope);
        this.domain = procedurecodedomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.procedureCodeService = procedurecodeservice;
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
            "isNew":                this.domain.newRecord,
            "businessUnit":         this.userData.businessUnit,
            "commRefNum":           record.commRefNum,
            "commDesc":             record.commDesc,
            "status":               "A",
            "appliesToCalibration": record.appliesToCalibration == 'T' ? 'T' : 'F',
            "appliesToPm":          record.appliesToPm == 'T' ? 'T' : 'F',

        };

        this.saveUpdateProcedureCode( params )
            .then( data => {
                $log.info( 'saveUpdateProcedureCode: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessprocedureCodeFormView').modal('show');
                } else {
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( params);
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                        this.domain.currentSelectedRecord = params;
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex].commDesc = data.commDesc;
                        this.domain.originalGridData[this.domain.currentRecordIndex].revisedBy = data.revisedBy;
                        this.domain.originalGridData[this.domain.currentRecordIndex].dateRevised = data.dateRevised;
                    }
                    // this.domain.currentSelectedRecord.appliesToCalibration = data.appliesToCalibration;
                    // this.domain.currentSelectedRecord.appliesToPm = data.appliesToPm;

                    this.domain.currentSelectedRecord.appliesToCalibration = data.appliesToCalibration ==  "T" ? "T" : "F";
                    this.domain.currentSelectedRecord.appliesToPm = data.appliesToPm ==  "T" ? "T" : "F";
                    this.domain.currentSelectedRecord.revisedBy = data.revisedBy;
                    this.domain.currentSelectedRecord.dateRevised = data.dateRevised;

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
            "isNew": false,

            "businessUnit":         this.userData.businessUnit,
            "commRefNum":           this.domain.currentSelectedRecord.commRefNum,
            "commDesc":             this.domain.currentSelectedRecord.commDesc,
            "appliesToCalibration": this.domain.currentSelectedRecord.appliesToCalibration,
            "appliesToPm":          this.domain.currentSelectedRecord.appliesToPm,
            "status":               "I"
        };

        this.deleteProcedureCode( params )
            .then( data => {
                $log.info( 'deleteProcedureCode: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessProcedureCode').modal('show');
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
            } );
    }

    reactivateSegment() {
        let params = {
            "isNew":                false,
            "businessUnit":         this.userData.businessUnit,
            "commRefNum":           this.domain.currentSelectedRecord.commRefNum,
            "commDesc":             this.domain.currentSelectedRecord.commDesc,
            "appliesToCalibration": this.domain.currentSelectedRecord.appliesToCalibration,
            "appliesToPm":          this.domain.currentSelectedRecord.appliesToPm,
            "status":               "A"
        };

        this.deleteProcedureCode( params )
            .then( data => {
                $log.info( 'deleteProcedureCode: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessProcedureCode').modal('show');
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
        this.$state.go('app.codemaintenance.procedurecode.procedurecodelist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.procedurecode.procedurecodequery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.procedurecode.procedurecodeformview');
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

    saveUpdateProcedureCode(params) {
        return this.dataService.saveUpdateProcedureCode(params).then(result => result.data);
    }
    deleteProcedureCode(params) {
        return this.dataService.deleteProcedureCode(params).then(result => result.data);
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PROCEDURE_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default ProcedureCodeController;
