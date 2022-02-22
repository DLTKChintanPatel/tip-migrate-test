// LINT_TAG C80C1F4CA7D7DFF4A61331C9F5E63FE41C2674BB5B5039CA8C4FF762F684108B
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
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].PROCEDURE_CODE);
                    this.segmentScope.$emit("SET_WARNING_MESS", this.warningMessage);
                    angular.element('#warningMessprocedureCodeFormView').modal('show');
                } else {
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push(data);
                        this.domain.routingListGridData.push(data);
                        this.domain.currentRecordIndex = this.domain.routingListGridData.length - 1;
                    } else {
                        let index = this.domain.originalGridData.findIndex(row => row.commRefNum == this.domain.currentSelectedRecord.commRefNum && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
                        if (index != -1) {
                            this.domain.originalGridData[index] = data;
                        }
                        this.domain.routingListGridData[this.domain.currentRecordIndex] = data;
                    }
                    this.domain.currentSelectedRecord = data;
                    this.domain.currentSelectedRecord.appliesToCalibration = data.appliesToCalibration ==  "T" ? "T" : "F";
                    this.domain.currentSelectedRecord.appliesToPm = data.appliesToPm ==  "T" ? "T" : "F";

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
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].PROCEDURE_CODE);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeRecordFromGridList();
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
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].PROCEDURE_CODE);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeRecordFromGridList();
                }
            } );
    }

    removeRecordFromGridList() {
        let index = this.domain.originalGridData.findIndex(row => row.commRefNum == this.domain.currentSelectedRecord.commRefNum && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.routingListGridData.length > 0) {
            this.domain.routingListGridData.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex == 0) {
                this.domain.currentSelectedRecord = this.domain.routingListGridData[this.domain.currentRecordIndex];
            } else {
                this.domain.currentRecordIndex--;
                this.domain.currentSelectedRecord = this.domain.routingListGridData[this.domain.currentRecordIndex];
            }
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
        if (this.domain.routingListGridData && this.domain.routingListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.routingListGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.routingListGridData && this.domain.routingListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.routingListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.routingListGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.routingListGridData && this.domain.routingListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.routingListGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.routingListGridData && this.domain.routingListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.routingListGridData.length - 1;
            this.setRecord(this.domain.routingListGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.routingListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.routingListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.routingListGridData.length - 1 ) ) ? true : false;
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
