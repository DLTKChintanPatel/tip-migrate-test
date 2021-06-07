// LINT_TAG 33B9510E06D783AD0A2E81A92C9F42C878A4905F4A6547F407A6D17EE319BF5B
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class FederalSupplyCodeController extends CodeMaintenanceController {
    constructor(federalsupplycodeservice, dataService, $state, federalsupplycodedomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('federalSupplyCode', dataService, federalsupplycodedomain, $state, $stateParams, $q, $scope);
        this.domain = federalsupplycodedomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.federalSupplyCodeService = federalsupplycodeservice;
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
            "isNew":             this.domain.newRecord,
            "fedSupplyCode":     record.fedSupplyCode,
            "fedSupplyCodeDesc": record.fedSupplyCodeDesc,
            "businessUnit":      this.userData.businessUnit,
            "status":            "A",
        };

        this.saveOrUpdateFederalSupplyCode( params )
            .then( data => {
                $log.info( 'saveOrUpdateFederalSupplyCode: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessFederalSupplyCodeFormView').modal('show');
                } else {
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                        this.domain.currentSelectedRecord = data;
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex].fedSupplyCode = data.fedSupplyCode;
                        this.domain.originalGridData[this.domain.currentRecordIndex].fedSupplyCodeDesc = data.fedSupplyCodeDesc;
                        this.domain.originalGridData[this.domain.currentRecordIndex].revisedBy = data.revisedBy;
                        this.domain.originalGridData[this.domain.currentRecordIndex].dateRevised = data.dateRevised;
                    }
                    this.domain.currentSelectedRecord.fedSupplyCodeDesc = data.fedSupplyCodeDesc;
                    this.domain.currentSelectedRecord.revisedBy = data.revisedBy;
                    this.domain.currentSelectedRecord.dateRevised = data.dateRevised;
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
        //this.disable=enable;
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment() {
        let params = {
            "isNew":             false,
            "fedSupplyCode":     this.domain.currentSelectedRecord.fedSupplyCode,
            "fedSupplyCodeDesc": this.domain.currentSelectedRecord.fedSupplyCodeDesc,
            "status":            "I",
            "businessUnit":      this.userData.businessUnit
        };

        this.deleteFederalSupplyCode( params )
            .then( data => {
                $log.info( 'deleteFederalSupplyCode: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessFederalSupplyCodeFormView').modal('show');
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length == 0) {
                        this.domain.deleteOrReactivateDataFinished = true;
                        this.navToQueryTab();
                    }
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
            "isNew":             false,
            "fedSupplyCode":     this.domain.currentSelectedRecord.fedSupplyCode,
            "fedSupplyCodeDesc": this.domain.currentSelectedRecord.fedSupplyCodeDesc,
            "status":            "A",

            "businessUnit": this.userData.businessUnit
        };
        this.deleteFederalSupplyCode( params )
            .then( data => {
                $log.info( 'deleteFederalSupplyCode: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessFederalSupplyCodeFormView').modal('show');
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length == 0) {
                        this.domain.deleteOrReactivateDataFinished = true;
                        this.navToQueryTab();
                    }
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
        this.$state.go('app.codemaintenance.federalsupplycode.federalsupplycodelist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.federalsupplycode.federalsupplycodequery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.federalsupplycode.federalsupplycodeformview');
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

    saveOrUpdateFederalSupplyCode(params) {
        return this.dataService.saveOrUpdateFederalSupplyCode(params).then(result => result.data);
    }
    deleteFederalSupplyCode(params) {
        return this.dataService.deleteFederalSupplyCode(params).then(result => result.data);
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].FEDERAL_SUPPLY_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default FederalSupplyCodeController;
