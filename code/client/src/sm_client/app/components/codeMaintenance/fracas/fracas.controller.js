// LINT_TAG F5C84FEF217D1CE49A8DF29D1AA887E9483342B8D7643AEFA953D83D2D47F3A5
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class FracasController extends CodeMaintenanceController {
    constructor(fracasservice, dataService, $state, fracasdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('fracas', dataService, fracasdomain, $state, $stateParams, $q, $scope);
        this.domain = fracasdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.fracasService = fracasservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.validateUnAuthorizedAccess("MDfrmFracasIdentifier953", "NOT_AUTHORIZED");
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
            // "isNew":        this.domain.newRecord,
            "gFracasIdentifierPk": record.gfracasIdentifierPk,
            "fracasIdentifier":    record.fracasIdentifier,
            "businessUnit":        this.userData.businessUnit,
            "rStatus":             record.rstatus,
            "description":         record.description,
        };

        this.dataService.saveFracasIdentifier( params )
            .then( data => {
                $log.info( 'saveFracasIdentifier: ', data );
                if ( data.data.message ) {
                    if ( data.data.message == "DUPLICATE_FRACAS_IDENTIFIER" ) {
                        this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].DUPLICATE_FRACAS_IDENTIFIER);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                        angular.element('#warningMess').modal('show');
                    }
                } else {
                    let gFracasIdentier = data.data.gFracasIdentier;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(gFracasIdentier);
                        this.domain.mapSourceGridData.push(gFracasIdentier);
                        this.domain.currentRecordIndex = this.domain.mapSourceGridData.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, gFracasIdentier);
                        }
                        this.domain.mapSourceGridData[this.domain.currentRecordIndex] = gFracasIdentier;
                    }
                    this.domain.currentSelectedRecord = gFracasIdentier;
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
            //"isNew":        false,
            "gFracasIdentifierPk": this.domain.currentSelectedRecord.gfracasIdentifierPk,
            "fracasIdentifier":    this.domain.currentSelectedRecord.fracasIdentifier,
            "businessUnit":        this.userData.businessUnit,
            //"rStatus":             this.domain.currentSelectedRecord.rStatus,
            "description":         this.domain.currentSelectedRecord.description,
        };
        params.rStatus = "I";

        this.dataService.saveFracasIdentifier( params )
            .then( data => {
                $log.info( 'saveFracasIdentifier: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].FRACAS_IDENTIFIER);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        //           "isNew":        false,
                        "gFracasIdentifierPk": this.domain.currentSelectedRecord.gfracasIdentifierPk,
                        "fracasIdentifier":    this.domain.currentSelectedRecord.fracasIdentifier,
                        "businessUnit":        this.userData.businessUnit,
                        //"rStatus":             this.domain.currentSelectedRecord.rStatus,
                        "description":         this.domain.currentSelectedRecord.description,
                    };
                    params.rStatus = "A";

                    this.dataService.saveFracasIdentifier( params )
                        .then( data => {
                            $log.info( 'saveFracasIdentifier: ', data );
                            if ( data.data.message ) {
                                this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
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
        this.$state.go('app.codemaintenance.fracas.fracaslist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.fracas.fracasquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.fracas.fracasformview');
    }
}

export default FracasController;
