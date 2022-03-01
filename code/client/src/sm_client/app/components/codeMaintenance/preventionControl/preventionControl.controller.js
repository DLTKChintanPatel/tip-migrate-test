// LINT_TAG 4AADB269DF71AC2657C87104BEE1A801B51EA9A435BC8B42F47C30A49EC1DA12
'use strict';
import $log from 'hlog';
import MaintenanceController from '../codeMaintenance.controller';

class PreventionControlController extends MaintenanceController {
    constructor(preventioncontrolservice, dataService, $state, preventioncontroldomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('preventionControl', dataService, preventioncontroldomain, $state, $stateParams, $q, $scope);
        this.domain = preventioncontroldomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.preventionControlService = preventioncontrolservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.timeout = $timeout;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let menuAccess = this.getMenuAccess('FMEfrmFmePreventionControl');
        if (menuAccess.accessType != 'N') {
            this.domain.viewOnly = menuAccess.accessType != 'E';
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.viewOnly = true;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.$state.go('error', { "data": this.warningMessage });
        }

        super.activate();

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationController tip:logout");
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
            "isNew":             this.domain.newRecord,
            "preventionControl": record,
            "businessUnit":      this.userData.businessUnit
        };

        if (this.domain.newRecord && record.preventionControl) {
            this.dataService.addMRUEntry('preventionControlMRU', record.preventionControl);
        }

        this.dataService.saveUpdatePreventionControl( params )
            .then( data => {
                $log.info( 'preventionControl: ', data );
                if ( data.data.message ) {
                    if ( data.data.message.includes("DUPLICATE") ) {
                        let warningMessage = this.getVariMessage(data.data.message);
                        //DUPLICATE_RECORD_IN_OTHER_BU
                        warningMessage = warningMessage.replace("%1%", this.vari[0].PREVENTION_CONTROL);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.timeout(() => {
                                $('#preventionControl').focus();
                            }, 100);
                        });
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(data.data.preventionControl);
                        this.domain.currentGridResults.push(data.data.preventionControl);
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index >= 0) {
                            this.domain.originalGridData[index] = data.data.preventionControl;
                        }
                        if (this.domain.currentRecordIndex >= 0) {
                            this.domain.currentGridResults[this.domain.currentRecordIndex] = data.data.preventionControl;
                        }
                    }
                    this.domain.currentSelectedRecord = data.data.preventionControl;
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
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment(false);
            }
        });
    }

    deleteSegment(reactivate = false) {
        let params = {
            "isNew":             false,
            "preventionControl": this.domain.currentSelectedRecord,
            "businessUnit":      this.userData.businessUnit
        };
        params.preventionControl.RStatus = reactivate ? "A" : "I";
        params.reactivate = reactivate;

        this.dataService.saveUpdatePreventionControl( params )
            .then( data => {
                if ( data.data.message ) {
                    this.domain.currentSelectedRecord.RStatus = reactivate ? "I" : "A";
                    let warningMessage = this.getVariMessage(data.data.message);
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PREVENTION_CONTROL);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index >= 0) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    if (this.domain.currentRecordIndex >= 0) {
                        this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                    }
                    if (this.domain.currentGridResults.length > 0) {
                        if (this.domain.currentRecordIndex > 0) {
                            this.domain.currentRecordIndex--;
                        }
                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('DELETE_DATA');
                    } else {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PREVENTION_CONTROL);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment(true);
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

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.preventioncontrol.preventioncontrollist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.preventioncontrol.preventioncontrolquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.preventioncontrol.preventioncontrolformview');
    }
}

export default PreventionControlController;
