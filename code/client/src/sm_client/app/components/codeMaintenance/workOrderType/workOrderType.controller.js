// LINT_TAG 99A4F663016F72F0D21057C7AF33C3950B095B7930B0BBC2BD01E64C3DE92F9F
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class WorkOrderTypeController extends CodeMaintenanceController {
    constructor(workordertypeservice, dataService, $state, workordertypedomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('workOrderType', dataService, workordertypedomain, $state, $stateParams, $q, $scope);
        this.domain = workordertypedomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.workOrderTypeService = workordertypeservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.validateUnAuthorizedAccess("NCfrmGWorkOrderType188", "NOT_AUTHORIZED");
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
            "workRecord":   record,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.saveUpdateWorkOrderType( params )
            .then( data => {
                $log.info( 'saveUpdateWorkOrderType: ', data );
                if ( data.data.message ) {
                    if ( data.data.message == "DUPLICATE_WORK_ORDER_TYPE" ) {
                        this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].DUPLICATE_WORK_ORDER_TYPE);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                        angular.element('#warningMess').modal('show');
                    }
                } else {
                    this.domain.currentSelectedRecord = data.data.workRecord;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.data.workRecord );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = data.data.workRecord;
                    }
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
            "workRecord":   this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit
        };
        params.workRecord.RStatus = "I";

        this.dataService.saveUpdateWorkOrderType( params )
            .then( data => {
                $log.info( 'saveUpdateWorkOrderType: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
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
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].WORK_ORDER_TYPE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "isNew":        false,
                        "workRecord":   this.domain.currentSelectedRecord,
                        "businessUnit": this.userData.businessUnit
                    };
                    params.workRecord.RStatus = "A";

                    this.dataService.saveUpdateWorkOrderType( params )
                        .then( data => {
                            $log.info( 'saveUpdateWorkOrderType: ', data );
                            if ( data.data.message ) {
                                this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                                angular.element('#warningMess').modal('show');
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
            });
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
        this.$state.go('app.codemaintenance.workordertype.workordertypelist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.workordertype.workordertypequery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.workordertype.workordertypeformview');
    }
}

export default WorkOrderTypeController;
