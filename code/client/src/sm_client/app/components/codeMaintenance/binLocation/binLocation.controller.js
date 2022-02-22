// LINT_TAG 401B4B1937EE32E4273E6F7A50E75BFA84C6534C1927C4F1557FD05AB3BF8812
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class BinLocationController extends CodeMaintenanceController {
    constructor(binlocationservice, dataService, $state, binlocationdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('binLocation', dataService, binlocationdomain, $state, $stateParams, $q, $scope);
        this.domain = binlocationdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.binLocationService = binlocationservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.validateUnAuthorizedAccess("MDfrmBinLocation953", "NOT_AUTHORIZED");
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
            "binRecord":      record,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };

        this.dataService.saveUpdateBinLocation( params )
            .then( data => {
                $log.info( 'binLocation: ', data );
                if ( data.data.message ) {
                    let warningMessage = this.vari[0][data.data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].BIN_LOCATION);
                    this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.currentSelectedRecord = data.data.binRecord;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.data.binRecord );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = data.data.binRecord;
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
            "isNew":          false,
            "binRecord":      this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.binRecord.RStatus = "I";

        this.dataService.saveUpdateBinLocation( params )
            .then( data => {
                $log.info( 'binLocation: ', data );
                if ( data.data.message ) {
                    let warningMessage = this.vari[0][data.data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].BIN_LOCATION);
                    this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].BIN_LOCATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "isNew":          false,
                        "binRecord":      this.domain.currentSelectedRecord,
                        "businessUnit":   this.userData.businessUnit,
                        "isReactivating": true
                    };
                    params.binRecord.RStatus = "A";

                    this.dataService.saveUpdateBinLocation( params )
                        .then( data => {
                            $log.info( 'binLocation: ', data );
                            if ( data.data.message ) {
                                params.binRecord.RStatus = "I";
                                let warningMessage = this.vari[0][data.data.message];
                                warningMessage = warningMessage.replace("%1%", this.vari[0].BIN_LOCATION);
                                this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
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
        this.$state.go('app.codemaintenance.binlocation.binlocationlist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.binlocation.binlocationquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.binlocation.binlocationformview');
    }
}

export default BinLocationController;
