// LINT_TAG 855F6574D051B2BE0C03C891FCCB4EF645D545AC8AC7F7EAC60F744FEF7B2BC
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class ComplaintCodeController extends CodeMaintenanceController {
    constructor(complaintcodeservice, dataService, $state, complaintcodedomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('complaintCode', dataService, complaintcodedomain, $state, $stateParams, $q, $scope);
        this.domain = complaintcodedomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.complaintCodeService = complaintcodeservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.validateUnAuthorizedAccess("MDfrmComplaintCode953", "NOT_AUTHORIZED");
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
            "isNew":           this.domain.newRecord,
            "complaintRecord": record,
            "businessUnit":    this.userData.businessUnit,
            "isReactivating":  false
        };

        this.dataService.saveUpdateComplaintCode( params )
            .then( data => {
                $log.info( 'saveUpdateComplaintCode: ', data );
                if ( data.data.message ) {
                    let warningMessage = this.vari[0][data.data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].COMPLAINT_CODE);
                    this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
                    angular.element('#warningMess').modal('show');
                } else {
                    let complaintRecord = data.data.complaintRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(complaintRecord);
                        this.domain.gridDataResults.push(complaintRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, complaintRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = complaintRecord;
                    }
                    this.domain.currentSelectedRecord = complaintRecord;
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
            "isNew":           false,
            "complaintRecord": this.domain.currentSelectedRecord,
            "businessUnit":    this.userData.businessUnit,
            "isReactivating":  false
        };
        params.complaintRecord.RStatus = "I";

        this.dataService.saveUpdateComplaintCode( params )
            .then( data => {
                $log.info( 'saveUpdateComplaintCode: ', data );
                if ( data.data.message ) {
                    let warningMessage = this.vari[0][data.data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].COMPLAINT_CODE);
                    this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].COMPLAINT_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "isNew":           false,
                        "complaintRecord": this.domain.currentSelectedRecord,
                        "businessUnit":    this.userData.businessUnit,
                        "isReactivating":  true
                    };
                    params.complaintRecord.RStatus = "A";

                    this.dataService.saveUpdateComplaintCode( params )
                        .then( data => {
                            $log.info( 'saveUpdateComplaintCode: ', data );
                            if ( data.data.message ) {
                                params.complaintRecord.RStatus = "I";
                                let warningMessage = this.vari[0][data.data.message];
                                warningMessage = warningMessage.replace("%1%", this.vari[0].COMPLAINT_CODE);
                                this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
                                angular.element('#warningMess').modal('show');
                            } else {
                                this.removeFromGrid();
                            }
                        } );
                }
            });
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.gridDataResults.length > 0) {
            this.domain.gridDataResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.gridDataResults[this.domain.currentRecordIndex];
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
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.complaintcode.complaintcodelist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.complaintcode.complaintcodequery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.complaintcode.complaintcodeformview');
    }
}

export default ComplaintCodeController;
