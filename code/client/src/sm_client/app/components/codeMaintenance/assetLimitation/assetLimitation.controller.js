// LINT_TAG 5288BBEC7346231F552D4D0F2E1E02892FA3A8C7FA0FD40C5A060EB8E94E4A8A
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class AssetLimitationController extends CodeMaintenanceController {
    constructor(assetlimitationservice, dataService, $state, assetlimitationdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('assetLimitation', dataService, assetlimitationdomain, $state, $stateParams, $q, $scope);
        this.domain = assetlimitationdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.assetLimitationService = assetlimitationservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        super.activate();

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
            "isNew":              this.domain.newRecord,
            "businessUnit":       this.userData.businessUnit,
            "toolLimitationCode": record.toolLimitationCode,
            "toolLimitationDesc": record.toolLimitationDesc,
            "status":             "A"
        };
        this.saveUpdateAssetLimitation( params )
            .then( data => {
                $log.info( 'saveUpdateAssetLimitation: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessAssetLimitationFormView').modal('show');
                } else {
                    if ( this.domain.newRecord == true ) {
                        //this.domain.originalGridData.push(data.assetRecord);
                        this.domain.originalGridData.push(data);
                        this.domain.currentGridResults.push(data);
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                        this.domain.currentSelectedRecord = data;
                    } else {
                        this.domain.currentSelectedRecord.toolLimitationDesc   = data.toolLimitationDesc;
                    }

                    this.domain.currentSelectedRecord.revisedBy   = data.revisedBy;
                    this.domain.currentSelectedRecord.dateRevised   = this.frmtDateToDate(data.dateRevised);

                    // this.domain.viewOnly = true;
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
            "isNew":              false,
            "businessUnit":       this.userData.businessUnit,
            "toolLimitationCode": this.domain.currentSelectedRecord.toolLimitationCode,
            "toolLimitationDesc": this.domain.currentSelectedRecord.toolLimitationDesc,
            "status":             "I"
        };

        this.deleteAssetLimitation(params)
            .then( data => {
                $log.info('deleteAssetLimitation: ', data);
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessAssetLimitationFormView').modal('show');
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index != -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    if (this.domain.currentGridResults.length > 0) {
                        this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                        if (this.domain.currentGridResults.length == 0) {
                            this.domain.deleteOrReactivateDataFinished = true;
                            this.navToQueryTab();
                        }
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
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
            "isNew":              false,
            "businessUnit":       this.userData.businessUnit,
            "toolLimitationCode": this.domain.currentSelectedRecord.toolLimitationCode,
            "toolLimitationDesc": this.domain.currentSelectedRecord.toolLimitationDesc,
            "status":             "A"
        };
        this.deleteAssetLimitation(params)
            .then( data => {
                $log.info('deleteAssetLimitation: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessAssetLimitation').modal('show');
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index != -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    if (this.domain.currentGridResults.length > 0) {
                        this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                        if (this.domain.currentGridResults.length == 0) {
                            this.domain.deleteOrReactivateDataFinished = true;
                            this.navToQueryTab();
                        }
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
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
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.assetlimitation.assetlimitationlist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.assetlimitation.assetlimitationquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.assetlimitation.assetlimitationformview');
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

    saveUpdateAssetLimitation(params) {
        return this.dataService.saveUpdateAssetLimitation(params).then(result => result.data);
    }

    deleteAssetLimitation(params) {
        return this.dataService.deleteAssetLimitation(params).then(result => result.data);
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].ASSET_LIMITATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default AssetLimitationController;
