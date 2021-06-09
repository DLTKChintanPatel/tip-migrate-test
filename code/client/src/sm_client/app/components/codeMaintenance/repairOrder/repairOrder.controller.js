// LINT_TAG 6FF20676DC7F7B2D69FC4669F14BDB3150F9DC8A3A15E60B0D29E94F14F24B1E
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class RepairOrderController extends CodeMaintenanceController {
    constructor(name, repairorderservice, dataService, $state, repairorderdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super(name, dataService, repairorderdomain, $state, $stateParams, $q, $scope);
        this.name = name;
        this.domain = repairorderdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.repairOrderService = repairorderservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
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

        this.validateUnAuthorizedAccess("MDfrmRepairOrders953", "NOT_AUTHORIZED");
    }

    triggerSave() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveData(record) {
        let saveRecord = angular.copy(record);
        saveRecord.dateClosed = this.dateToFrmtDate(saveRecord.dateClosed);
        saveRecord.resolveByDate = this.dateToFrmtDate(saveRecord.resolveByDate);
        saveRecord.promiseDate = this.dateToFrmtDate(saveRecord.promiseDate);

        let params = {
            "isNew":             this.domain.newRecord,
            "repairOrderRecord": saveRecord,
            "businessUnit":      this.userData.businessUnit
        };

        this.dataService.saveUpdateRepairOrder( params )
            .then( data => {
                $log.info( 'saveUpdateRepairOrder: ', data );
                if ( data.data.message ) {
                    if ( data.data.message == "DUPLICATE_REPAIR_ORDER" ) {
                        this.messageDialogBoxService.show(this.vari[0].DUPLICATE_REPAIR_ORDER, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            $('#repairNumber').focus();
                        });
                    } else if (data.data.message == 'ENTER_VALID_PART_NUMBER') {
                        this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_PART_NUMBER, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            $('#partNumber').focus();
                        });
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.domain.currentSelectedRecord = data.data.repairOrderRecord;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.data.repairOrderRecord );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = data.data.repairOrderRecord;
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
            "isNew":             false,
            "repairOrderRecord": this.domain.currentSelectedRecord,
            "businessUnit":      this.userData.businessUnit
        };
        params.repairOrderRecord.RStatus = "I";

        this.dataService.saveUpdateRepairOrder( params )
            .then( data => {
                $log.info( 'saveUpdateRepairOrder: ', data );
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

    triggerReactivate() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].REPAIR_ORDER);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }

    reactivateSegment() {
        let params = {
            "isNew":             false,
            "repairOrderRecord": this.domain.currentSelectedRecord,
            "businessUnit":      this.userData.businessUnit
        };
        params.repairOrderRecord.RStatus = "A";

        this.dataService.saveUpdateRepairOrder( params )
            .then( data => {
                $log.info( 'saveUpdateRepairOrder: ', data );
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

    loadWorkOrders(record) {
        return this.$q((resolve, reject) => {
            if (record.repairNumber) {
                let params = {
                    "repairNumber": record.repairNumber,
                    "businessUnit": this.userData.businessUnit
                };
                this.dataService.getWorkOrderRepairNumList(params).then(data => {
                    if (data.data.message) {
                        this.segmentScope.$emit("SET_WARNING_MESS", this.getVariMessage(data.data.message));
                        angular.element('#warningMess').modal('show');
                        resolve([]);
                    } else {
                        if (data.data.workOrderList) {
                            this.domain.originalWorkOrdersGridData = data.data.workOrderList;
                        } else {
                            this.domain.originalWorkOrdersGridData = [];
                        }
                        if (this.domain.originalWorkOrdersGridData.length > 0) {
                            this.domain.currentSelectedWorkOrderRecord = data.data.workOrderList[0];
                        } else {
                            this.domain.currentSelectedWorkOrderRecord = {};
                        }
                        this.domain.currentWorkOrderRecordIndex = 0;
                        resolve([]);
                    }
                });
            } else {
                this.domain.originalWorkOrdersGridData = [];
                this.domain.currentSelectedWorkOrderRecord = {};
                this.domain.currentWorkOrderRecordIndex = 0;
                resolve([]);
            }
        });
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.loadWorkOrders(record).then(() => {
            this.segmentScope.$broadcast('RECORD_CHANGED');
        });
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.repairorder.repairorderlist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.repairorder.repairorderquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.repairorder.repairorderformview');
    }
}

export default RepairOrderController;
