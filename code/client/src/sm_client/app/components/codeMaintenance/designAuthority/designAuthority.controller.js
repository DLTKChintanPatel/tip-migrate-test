// LINT_TAG A7781E596F0B9AC9688862D5EF9C98B81C4F1E5187C4D3428046FA57815CC974
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class DesignAuthorityController extends CodeMaintenanceController {
    constructor(designauthorityservice, dataService, $state, designauthoritydomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('designAuthority', dataService, designauthoritydomain, $state, $stateParams, $q, $scope);
        this.domain = designauthoritydomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.designAuthorityService = designauthorityservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.validateUnAuthorizedAccess("MDfrmDesignAuthority953", "NOT_AUTHORIZED");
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
            "isNew":         this.domain.newRecord,
            "designRecord":  record,
            "businessUnit":  this.userData.businessUnit,
            "isReacivating": false
        };

        this.dataService.saveUpdateDesignAuthority( params )
            .then( data => {
                $log.info( 'saveUpdateDesignAuthority: ', data );
                if ( data.data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.vari[0][data.data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].DESIGN_AUTHORITY);
                    this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
                    angular.element('#warningMess').modal('show');
                } else {
                    let designRecord = data.data.designRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(designRecord);
                        this.domain.gridDataResults.push(designRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, designRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = designRecord;
                    }
                    this.domain.currentSelectedRecord = designRecord;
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
            "isNew":         false,
            "designRecord":  this.domain.currentSelectedRecord,
            "businessUnit":  this.userData.businessUnit,
            "isReacivating": false
        };
        params.designRecord.RStatus = "I";

        this.dataService.saveUpdateDesignAuthority( params )
            .then( data => {
                $log.info( 'saveUpdateDesignAuthority: ', data );
                if ( data.data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.vari[0][data.data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].DESIGN_AUTHORITY);
                    this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].DESIGN_AUTHORITY);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "isNew":         false,
                        "designRecord":  this.domain.currentSelectedRecord,
                        "businessUnit":  this.userData.businessUnit,
                        "isReacivating": true
                    };
                    params.designRecord.RStatus = "A";

                    this.dataService.saveUpdateDesignAuthority( params )
                        .then( data => {
                            $log.info( 'saveUpdateDesignAuthority: ', data );
                            if ( data.data.message ) {
                                //DUPLICATE_RECORD_IN_OTHER_BU
                                params.designRecord.RStatus = "I";
                                let warningMessage = this.vari[0][data.data.message];
                                warningMessage = warningMessage.replace("%1%", this.vari[0].DESIGN_AUTHORITY);
                                this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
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
        this.$state.go('app.codemaintenance.designauthority.designauthoritylist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.designauthority.designauthorityquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.designauthority.designauthorityformview');
    }
}

export default DesignAuthorityController;
