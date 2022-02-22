// LINT_TAG 9D8D729078F8D30554F4965446A703AA186080A68742DB0AA1A255B3BA19B94D
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class StockRoomLocationController extends CodeMaintenanceController {
    constructor(stockroomlocationservice, dataService, $state, stockroomlocationdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('stockRoomLocation', dataService, stockroomlocationdomain, $state, $stateParams, $q, $scope);
        this.domain = stockroomlocationdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.stockRoomLocationService = stockroomlocationservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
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
            "isNew":                      record.newRecord,
            "location":                   record.location,
            "gtLocationPk":               record.gtLocationPk || 0,
            "locationDesc":               record.locationDesc,
            "stockRoom":                  record.stockRoom,
            "gtype":                      record.gtype,
            "status":                     "A",
            "businessUnit":               this.userData.businessUnit,
            "primaryGtLocationContact":   record.primaryGtLocationContact ? record.primaryGtLocationContact : null,
            "secondaryGtLocationContact": record.secondaryGtLocationContact ? record.secondaryGtLocationContact : null,
            "alternateGtLocationContact": record.alternateGtLocationContact ? record.alternateGtLocationContact : null,
        };
        // params.isNew = true;
        // if (this.domain.currentSelectedRecord) {
        //     params.isNew = false;
        // }

        this.saveUpdateStockRoomLocation( params )
            .then( data => {
                $log.info( 'saveUpdateStockRoomLocation: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].STOCK_ROOM_LOCATION);
                    this.segmentScope.$emit("SET_WARNING_MESS", this.warningMessage);
                    angular.element('#warningMessStockRoomLocationFormView').modal('show');
                } else {
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push(data);
                        this.domain.routingListGridData.push(data);
                        this.domain.currentRecordIndex = this.domain.routingListGridData.length - 1;
                    } else {
                        let index = this.domain.originalGridData.findIndex(row => row.location == this.domain.currentSelectedRecord.location &&
                                                                                  row.gtype == this.domain.currentSelectedRecord.gtype &&
                                                                                  row.stockRoom == this.domain.currentSelectedRecord.stockRoom &&
                                                                                  row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
                        if (index != -1) {
                            this.domain.originalGridData[index] = data;
                        }
                        this.domain.routingListGridData[this.domain.currentRecordIndex] = data;
                    }
                    this.domain.currentSelectedRecord = data;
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
            "businessUnit": this.userData.businessUnit,
            "status":       "I",
            "location":     this.domain.currentSelectedRecord.location,
            "locationDesc": this.domain.currentSelectedRecord.locationDesc,
            "stockRoom":    this.domain.currentSelectedRecord.stockRoom,
            "gtype":        this.domain.currentSelectedRecord.gtype,
            "gtLocationPk": this.domain.currentSelectedRecord.gtLocationPk || 0

        };

        this.deleteStockRoomLocation( params )
            .then( data => {
                $log.info( 'deleteStockRoomLocation: ', data );
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].STOCK_ROOM_LOCATION);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeRecordFromGridList();
                }
            } );
    }

    reactivateSegment() {
        let params = {
            "isNew":        false,
            "businessUnit": this.userData.businessUnit,
            "status":       "A",
            "location":     this.domain.currentSelectedRecord.location,
            "locationDesc": this.domain.currentSelectedRecord.locationDesc,
            "stockRoom":    this.domain.currentSelectedRecord.stockRoom,
            "gtype":        this.domain.currentSelectedRecord.gtype,
            "gtLocationPk": this.domain.currentSelectedRecord.gtLocationPk || 0

        };
        this.deleteStockRoomLocation( params )
            .then( data => {
                $log.info( 'deleteStockRoomLocation: ', data );
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].STOCK_ROOM_LOCATION);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeRecordFromGridList();
                }
            } );
    }

    removeRecordFromGridList() {
        let index = this.domain.originalGridData.findIndex(row => row.location == this.domain.currentSelectedRecord.location &&
                                                                  row.gtype == this.domain.currentSelectedRecord.gtype &&
                                                                  row.stockRoom == this.domain.currentSelectedRecord.stockRoom &&
                                                                  row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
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
        this.$state.go('app.codemaintenance.stockroomlocation.stockroomlocationlist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.stockroomlocation.stockroomlocationquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.stockroomlocation.stockroomlocationformview');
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

    saveUpdateStockRoomLocation(params) {
        return this.dataService.saveUpdateStockRoomLocation(params).then(result => result.data);
    }
    deleteStockRoomLocation(params) {
        return this.dataService.deleteStockRoomLocation(params).then(result => result.data);
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].STOCK_ROOM_LOCATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default StockRoomLocationController;
