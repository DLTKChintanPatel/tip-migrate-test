// LINT_TAG AB31C99B0C1D64DA09DE65B637956EFF3191D9166791CCAD1E787A547329D668
'use strict';
import $log from 'hlog';
import MaintenanceController from '../codeMaintenance.controller';

class EventsController extends MaintenanceController {
    constructor(eventsservice, dataService, $state, eventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile) {
        super('events', dataService, eventsdomain, $state, $stateParams, $q, $scope);
        this.domain = eventsdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.eventsService = eventsservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.timeout = $timeout;
        this.$compile = $compile;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let menuAccess = this.getMenuAccess('SNfrmSnEvents');
        this.domain.accessType = menuAccess.accessType;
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

    manageAccess (record) {
        if (record) {
            this.recordViewOnly = this.domain.viewOnly || record.RStatus == 'I' || record.businessUnit != this.userData.businessUnit;
        } else {
            this.recordViewOnly = true;
        }
    }

    triggerSave() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveData(record) {
        let params = {
            "isNew":        this.domain.newRecord,
            "event":        record,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.saveUpdateEvent( params )
            .then( data => {
                $log.info( 'events: ', data );
                if ( data.data.message ) {
                    if ( data.data.message == "DUPLICATE" ) {
                        this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.timeout(() => {
                                $('#events').focus();
                            }, 100);
                        });
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(data.data.event);
                        this.domain.currentGridResults.push(data.data.event);
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index >= 0) {
                            this.domain.originalGridData[index] = data.data.event;
                        }
                        if (this.domain.currentRecordIndex >= 0) {
                            this.domain.currentGridResults[this.domain.currentRecordIndex] = data.data.event;
                        }
                    }
                    this.domain.currentSelectedRecord = data.data.event;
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
            "isNew":        false,
            "event":        this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit
        };
        params.event.RStatus = reactivate ? "A" : "I";

        this.dataService.saveUpdateEvent( params )
            .then( data => {
                if ( data.data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].EVENTS);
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
        this.$state.go('app.codemaintenance.events.eventslist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.events.eventsquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.events.eventsformview');
    }
}

export default EventsController;
