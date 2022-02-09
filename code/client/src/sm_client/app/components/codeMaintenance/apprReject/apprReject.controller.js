// LINT_TAG F367C5F444C2840AC0C5419113D0AFF34711104A84C22355E1A5F4D459B1CE05
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class ApprRejectController extends CodeMaintenanceController {
    constructor(apprrejectservice, dataService, $state, apprrejectdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('apprReject', dataService, apprrejectdomain, $state, $stateParams, $q, $scope);
        this.domain = apprrejectdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.apprRejectService = apprrejectservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.validateUnAuthorizedAccess("MDfrmApprReject953", "NOT_AUTHORIZED");
        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        super.activate();

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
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
            "isNew":          this.domain.newRecord,
            "apprReject":     record,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };

        this.dataService.updateSaveApprReject( params )
            .then( data => {
                $log.info( 'apprReject: ', data );
                if ( data.data.message ) {
                    let warningMessage = this.getVariMessage(data.data.message);
                    warningMessage = warningMessage.replace("%1%", this.vari[0].APPROVAL_REJECTION_REASON);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.data.apprReject );
                        this.domain.currentGridResults.push(data.data.apprReject);
                        this.domain.currentRecordIndex = ( this.domain.currentGridResults.length - 1 );
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.currentSelectedRecord);
                        if (index > -1) {
                            this.domain.originalGridData[index] = data.data.apprReject;
                        }
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = data.data.apprReject;
                    }
                    this.domain.currentSelectedRecord = data.data.apprReject;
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
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment();
            }
        });
    }

    deleteSegment() {
        let params = {
            "isNew":          false,
            "apprReject":     this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.apprReject.rStatus = "I";

        this.dataService.updateSaveApprReject( params )
            .then( data => {
                $log.info( 'apprReject: ', data );
                if ( data.data.message ) {
                    let warningMessage = this.getVariMessage(data.data.message);
                    warningMessage = warningMessage.replace("%1%", this.vari[0].APPROVAL_REJECTION_REASON);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index > -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length > 0) {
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
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].APPROVAL_REJECTION_REASON);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "isNew":          false,
                        "apprReject":     this.domain.currentSelectedRecord,
                        "businessUnit":   this.userData.businessUnit,
                        "isReactivating": true
                    };
                    params.apprReject.rStatus = "A";

                    this.dataService.updateSaveApprReject( params )
                        .then( data => {
                            $log.info( 'apprReject: ', data );
                            if ( data.data.message ) {
                                let warningMessage = this.getVariMessage(data.data.message);
                                warningMessage = warningMessage.replace("%1%", this.vari[0].APPROVAL_REJECTION_REASON);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                this.domain.currentSelectedRecord.rStatus = "I";
                            } else {
                                let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                                if (index > -1) {
                                    this.domain.originalGridData.splice(index, 1);
                                }
                                this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                                if (this.domain.originalGridData.length > 0) {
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
                        } );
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
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.apprreject.apprrejectlist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.apprreject.apprrejectquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.apprreject.apprrejectformview');
    }
}

export default ApprRejectController;
