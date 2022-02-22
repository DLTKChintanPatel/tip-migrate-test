// LINT_TAG 8215924F860D9635622CF128E2EDDB7DE00325DFD5A838A7E639EEEDFB982C9C
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class LocationCodeController extends CodeMaintenanceController {
    constructor(locationcodeservice, dataService, $state, locationcodedomain, $stateParams, $q, $scope, $compile, messageDialogBoxService) {
        super('locationCode', dataService, locationcodedomain, $state, $stateParams, $q, $scope, $compile);
        this.domain = locationcodedomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.locationCodeService = locationcodeservice;
        this.vari = this.dataService.returnLanguage();
        this.$compile = $compile;
        this.messageDialogBoxService = messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.validateUnAuthorizedAccess("MDfrmLocation953", "NOT_AUTHORIZED");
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
            $log.info("LocationCodeController tip:logout");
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
        if (record && record.locateCode) {
            let params = {
                "isNew":          this.domain.newRecord,
                "locCode":        record,
                "businessUnit":   this.userData.businessUnit,
                "isReactivating": false
            };

            this.saveUpdateLocationCode( params )
                .then( data => {
                    $log.info( 'saveUpdateLocationCode: ', data );
                    if ( data.message ) {
                        //DUPLICATE_RECORD_IN_OTHER_BU
                        this.parentScope.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.parentScope.warningMessage = this.parentScope.warningMessage.replace("%1%", this.vari[0].LOCATION);
                        this.segmentScope.$emit("SET_WARNING_MESS", this.parentScope.warningMessage);
                        angular.element("#warningMessLocationCode").modal("show");
                    } else {
                        let locCode = data.locCode;
                        if (this.domain.newRecord) {
                            this.domain.originalGridData.push(locCode);
                            this.domain.mapSourceGridData.push(locCode);
                            this.domain.currentRecordIndex = this.domain.mapSourceGridData.length - 1;
                        } else {
                            let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                            if (index != -1) {
                                this.domain.originalGridData.splice(index, 1, locCode);
                            }
                            this.domain.mapSourceGridData[this.domain.currentRecordIndex] = locCode;
                        }
                        this.domain.currentSelectedRecord = locCode;
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('RECORD_CHANGED');
                    }
                } );
        }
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
            "locCode":        this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.locCode.RStatus = "I";

        this.saveUpdateLocationCode( params )
            .then( data => {
                $log.info( 'saveUpdateLocationCode: ', data );
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].LOCATION);
                    this.segmentScope.$emit("SET_WARNING_MESS", this.warningMessage);
                    angular.element('#warningMessLocationCode').modal('show');
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].LOCATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "isNew":          false,
                        "locCode":        this.domain.currentSelectedRecord,
                        "businessUnit":   this.userData.businessUnit,
                        "isReactivating": true
                    };
                    params.locCode.RStatus = "A";

                    this.saveUpdateLocationCode( params )
                        .then( data => {
                            $log.info( 'saveUpdateLocationCode: ', data );
                            if ( data.message ) {
                                params.locCode.RStatus = "I";
                                //DUPLICATE_RECORD_IN_OTHER_BU
                                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].LOCATION);
                                this.segmentScope.$emit("SET_WARNING_MESS", this.warningMessage);
                                angular.element('#warningMessLocationCode').modal('show');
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
        if (this.domain.mapSourceGridData.length > 0) {
            this.domain.mapSourceGridData.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.mapSourceGridData[this.domain.currentRecordIndex];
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
        this.setRecord(this.domain.mapSourceGridData[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.mapSourceGridData[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.mapSourceGridData[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.mapSourceGridData.length - 1;
        this.setRecord(this.domain.mapSourceGridData[this.domain.currentRecordIndex]);
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return this.domain.mapSourceGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.mapSourceGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.mapSourceGridData.length - 1;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.locationcode.locationcodelist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.locationcode.locationcodequery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.locationcode.locationcodeformview');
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

    saveUpdateLocationCode(params) {
        return this.dataService.saveUpdateLocationCode(params).then(result => result.data);
    }
}

export default LocationCodeController;
