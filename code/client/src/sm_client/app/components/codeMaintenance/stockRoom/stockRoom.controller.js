// LINT_TAG 621A88F4DEC1CC21DBE61C1BF9F4D4A4CB045CD1862FE3D48CC6535DF6A68586
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class StockRoomController extends CodeMaintenanceController {
    constructor(stockroomservice, dataService, $state, stockroomdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('stockRoom', dataService, stockroomdomain, $state, $stateParams, $q, $scope);
        this.domain = stockroomdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.stockRoomService = stockroomservice;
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
            "isNew":          this.domain.newRecord,
            "businessUnit":   this.userData.businessUnit,
            "stockRoom":      record.stockRoom,
            "stockRoomDesc":  record.stockRoomDesc,
            "status":         "A",
            "empNumScanOnly": "F"
        };
        this.saveUpdateStockRoom( params )
            .then( data => {
                $log.info( 'saveUpdateStockRoom: ', data );
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].STOCK_ROOM);
                    this.segmentScope.$emit("SET_WARNING_MESS", this.warningMessage);
                    angular.element('#warningMessStockRoomFormView').modal('show');
                } else {
                    if ( this.domain.newRecord == true ) {
                        //this.domain.originalGridData.push(data.assetRecord);
                        this.domain.originalGridData.push(data);
                        this.domain.routingListGridData.push(data);
                        this.domain.currentRecordIndex = this.domain.routingListGridData.length - 1;
                    } else {
                        let index = this.domain.originalGridData.findIndex(row => row.stockRoom == this.domain.currentSelectedRecord.stockRoom && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
                        if (index != -1) {
                            this.domain.originalGridData[index] = data;
                        }
                        this.domain.routingListGridData[this.domain.currentRecordIndex] = data;
                    }
                    this.domain.currentSelectedRecord = data;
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
            "isNew":          false,
            "businessUnit":   this.userData.businessUnit,
            "stockRoom":      this.domain.currentSelectedRecord.stockRoom,
            "stockRoomDesc":  this.domain.currentSelectedRecord.stockRoomDesc,
            "status":         "I",
            "empNumScanOnly": "F"
        };

        this.deleteStockRoom(params)
            .then( data => {
                $log.info('deleteStockRoom: ', data);
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].STOCK_ROOM);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeRecordFromGridList();
                }
            } );
    }

    reactivateSegment() {
        let params = {
            "isNew":          false,
            "businessUnit":   this.userData.businessUnit,
            "stockRoom":      this.domain.currentSelectedRecord.stockRoom,
            "stockRoomDesc":  this.domain.currentSelectedRecord.stockRoomDesc,
            "status":         "A",
            "empNumScanOnly": "F"
        };
        this.deleteStockRoom(params)
            .then( data => {
                $log.info('deleteStockRoom: ', data);
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].STOCK_ROOM);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeRecordFromGridList();
                }
            } );
    }

    removeRecordFromGridList() {
        let index = this.domain.originalGridData.findIndex(row => row.stockRoom == this.domain.currentSelectedRecord.stockRoom && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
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
        this.$state.go('app.codemaintenance.stockroom.stockroomlist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.stockroom.stockroomquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.stockroom.stockroomformview');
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

    saveUpdateStockRoom(params) {
        return this.dataService.saveUpdateStockRoom(params).then(result => result.data);
    }

    deleteStockRoom(params) {
        return this.dataService.deleteStockRoom(params).then(result => result.data);
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].STOCK_ROOM);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default StockRoomController;
