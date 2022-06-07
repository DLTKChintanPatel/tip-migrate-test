// LINT_TAG A322A602A1629110DA0AB62D95D22DF29749EB857474C8DD892E5B3915BA0C4C
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class FactoryCodeController extends CodeMaintenanceController {
    constructor(factorycodeservice, dataService, $state, factorycodedomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('factoryCode', dataService, factorycodedomain, $state, $stateParams, $q, $scope);
        this.domain = factorycodedomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.factoryCodeService = factorycodeservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.validateUnAuthorizedAccess("MDfrmFactory953", "NOT_AUTHORIZED");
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
        this.segmentScope.$broadcast('SAVE_FACTORY_CODE_CHANGES');
    }

    saveData(record) {
        let params = {
            "isNew":          this.domain.newRecord,
            "factoryRecord":  record,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };

        this.saveUpdateFactoryCode( params )
            .then( data => {
                $log.info( 'saveUpdateFactoryCode: ', data );
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].FACTORY_CODE);
                    this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
                    angular.element('#warningMessFactoryCode').modal('show');
                } else {
                    let factoryRecord = data.factoryRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(factoryRecord);
                        this.domain.gridDataResults.push(factoryRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, factoryRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = factoryRecord;
                    }
                    this.domain.currentSelectedRecord = factoryRecord;
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('FACTORY_CODE_RECORD_CHANGED');
                }
            } );
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.segmentScope.$broadcast('CANCEL_FACTORY_CODE_CHANGES');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.segmentScope.$broadcast('CANCEL_FACTORY_CODE_CHANGES');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.segmentScope.$broadcast('CREATE_FACTORY_CODE_RECORD');
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment() {
        let params = {
            "isNew":          false,
            "factoryRecord":  this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.factoryRecord.RStatus = "I";

        this.saveUpdateFactoryCode( params )
            .then( data => {
                $log.info( 'saveUpdateFactoryCode: ', data );
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].FACTORY_CODE);
                    this.segmentScope.$emit("SET_WARNING_MESS", this.warningMessage);
                    angular.element('#warningMessFactoryCode').modal('show');
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].FACTORY_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "isNew":          false,
                        "factoryRecord":  this.domain.currentSelectedRecord,
                        "businessUnit":   this.userData.businessUnit,
                        "isReactivating": true
                    };
                    params.factoryRecord.RStatus = "A";

                    this.saveUpdateFactoryCode( params )
                        .then( data => {
                            $log.info( 'saveUpdateFactoryCode: ', data );
                            if ( data.message ) {
                                params.factoryRecord.RStatus = "I";
                                //DUPLICATE_RECORD_IN_OTHER_BU
                                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].FACTORY_CODE);
                                this.segmentScope.$emit("SET_WARNING_MESS", this.warningMessage);
                                angular.element('#warningMessFactoryCode').modal('show');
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
            this.segmentScope.$broadcast('DELETE_FACTORY_CODE_RECORD');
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
        this.segmentScope.$broadcast('FACTORY_CODE_RECORD_CHANGED');
    }

    allowPrev () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.factorycode.factorycodelist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.factorycode.factorycodequery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.factorycode.factorycodeformview');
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

    saveUpdateFactoryCode(params) {
        return this.dataService.saveUpdateFactoryCode(params).then(result => result.data);
    }
}

export default FactoryCodeController;
