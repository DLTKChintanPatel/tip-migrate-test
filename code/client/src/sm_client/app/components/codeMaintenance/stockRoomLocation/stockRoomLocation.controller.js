// LINT_TAG C8E69568AEBEB4469053EC892946DE8CF275369AB6CC8FC2534A7752CE644B10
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
                    angular.element('#warningMessStockRoomLocationFormView').modal('show');
                } else {
                    this.domain.currentSelectedRecord = data;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push(data);
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = this.domain.currentSelectedRecord;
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
            "businessUnit": this.userData.businessUnit,
            "status":       "I",
            "location":     this.domain.currentSelectedRecord.location,
            "locationDesc": this.domain.currentSelectedRecord.locationDesc,
            "stockRoom":    this.domain.currentSelectedRecord.stockRoom,
            "gtype":        this.domain.currentSelectedRecord.gtype,

        };

        this.deleteStockRoomLocation( params )
            .then( data => {
                $log.info( 'deleteStockRoomLocation: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessStockRoomLocation').modal('show');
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
        let params = {
            "isNew":        false,
            "businessUnit": this.userData.businessUnit,
            "status":       "A",
            "location":     this.domain.currentSelectedRecord.location,
            "locationDesc": this.domain.currentSelectedRecord.locationDesc,
            "stockRoom":    this.domain.currentSelectedRecord.stockRoom,
            "gtype":        this.domain.currentSelectedRecord.gtype,

        };
        this.deleteStockRoomLocation( params )
            .then( data => {
                $log.info( 'deleteStockRoomLocation: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessStockRoomLocation').modal('show');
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
