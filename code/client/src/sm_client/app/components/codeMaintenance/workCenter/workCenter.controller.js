// LINT_TAG D7610D7935DB3F3FFC5F3F39C9048DE30329547592F7B2B87CA1C8BA1C5A3396
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class WorkCenterController extends CodeMaintenanceController {
    constructor(workcenterservice, dataService, $state, workcenterdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('workCenter', dataService, workcenterdomain, $state, $stateParams, $q, $scope);
        this.domain = workcenterdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.workCenterService = workcenterservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.validateUnAuthorizedAccess("MDfrmWorkCenter953", "NOT_AUTHORIZED");
        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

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
            "isNew":        this.domain.newRecord,
            "workRecord":   record,
            "businessUnit": this.userData.businessUnit,
            "reactivating": false
        };

        if (this.domain.newRecord && record.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', record.workCenter);
        }

        this.dataService.saveUpdateWorkCenter( params )
            .then( data => {
                $log.info( 'saveUpdateWorkCenter: ', data );
                if ( data.data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.vari[0][data.data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].WORK_CENTER);
                    this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
                    angular.element('#warningMess').modal('show');
                } else {
                    let workRecord = data.data.workRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(workRecord);
                        this.domain.gridDataResults.push(workRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, workRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = workRecord;
                    }
                    this.domain.currentSelectedRecord = workRecord;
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
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSegment();
                }
            });
    }

    deleteSegment() {
        let params = {
            "isNew":        false,
            "workRecord":   this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit,
            "reactivating": false
        };
        params.workRecord.RStatus = "I";

        this.dataService.saveUpdateWorkCenter( params )
            .then( data => {
                $log.info( 'saveUpdateWorkCenter: ', data );
                if ( data.data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.vari[0][data.data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].WORK_CENTER);
                    this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    triggerReactivate() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].WORK_CENTER);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }

    reactivateSegment() {
        let params = {
            "isNew":        false,
            "workRecord":   this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit,
            "reactivating": true
        };
        params.workRecord.RStatus = "A";

        this.dataService.saveUpdateWorkCenter( params )
            .then( data => {
                $log.info( 'saveUpdateWorkCenter: ', data );
                if ( data.data.message ) {
                    this.domain.currentSelectedRecord.RStatus = "I";
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.vari[0][data.data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].WORK_CENTER);
                    this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.removeFromGrid();
                }
            } );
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
        this.$state.go('app.codemaintenance.workcenter.workcenterlist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.workcenter.workcenterquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.workcenter.workcenterformview');
    }
}

export default WorkCenterController;
