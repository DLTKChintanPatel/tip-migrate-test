// LINT_TAG F2C46744CE721FCCBEC1E33B0ADB5294E59D54F4CEA15D8CAACBDAD26C79CD08
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class FederalSupplyClassificationController extends CodeMaintenanceController {
    constructor(federalsupplyclassificationservice, dataService, $state, federalsupplyclassificationdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('federalSupplyClassification', dataService, federalsupplyclassificationdomain, $state, $stateParams, $q, $scope);
        this.domain = federalsupplyclassificationdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.federalSupplyClassificationService = federalsupplyclassificationservice;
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
            "isNew":              this.domain.newRecord,
            //federalSupplyClassificationRecord: record,
            "fedSupplyClass":     record.fedSupplyClass,
            "fedSupplyClassDesc": record.fedSupplyClassDesc,
            "businessUnit":       this.userData.businessUnit,
            "status":             'A'
        };

        this.saveUpdateFederalSupplyClassification( params )
            .then( data => {
                $log.info( 'saveUpdateFederalSupplyClassification: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessFederalSupplyClassificationFormView').modal('show');
                } else {
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                        this.domain.currentSelectedRecord = data;
                    } else {
                        // this.domain.originalGridData[this.domain.currentRecordIndex].fedSupplyClass   = data.fedSupplyClass;
                        this.domain.originalGridData[this.domain.currentRecordIndex].fedSupplyClassDesc   = data.fedSupplyClassDesc;
                        this.domain.originalGridData[this.domain.currentRecordIndex].revisedBy   = data.revisedBy;
                        this.domain.originalGridData[this.domain.currentRecordIndex].dateRevised   = data.dateRevised;
                    }
                    this.domain.currentSelectedRecord.fedSupplyClassDesc = data.fedSupplyClassDesc;
                    this.domain.currentSelectedRecord.revisedBy = data.revisedBy;
                    this.domain.currentSelectedRecord.dateRevised = data.dateRevised;
                    // this.domain.viewOnly = true;
                    this.domain.saveCancel();
                    this.domain.createMapSource();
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
            "fedSupplyClass":     this.domain.currentSelectedRecord.fedSupplyClass,
            "fedSupplyClassDesc": this.domain.currentSelectedRecord.fedSupplyClassDesc,
            "businessUnit":       this.userData.businessUnit,
            "status":             'I'
        };

        this.deleteFederalSupplyClassification( params )
            .then( data => {
                $log.info( 'deleteFederalSupplyClassification: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessFederalSupplyClassificationFormView').modal('show');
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
                        this.domain.createMapSource();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    reactivateSegment() {
        let params = {
            "isNew":              false,
            "fedSupplyClass":     this.domain.currentSelectedRecord.fedSupplyClass,
            "fedSupplyClassDesc": this.domain.currentSelectedRecord.fedSupplyClassDesc,
            "businessUnit":       this.userData.businessUnit,
            "status":             "A"

        };

        this.deleteFederalSupplyClassification( params )
            .then( data => {
                $log.info( 'deleteFederalSupplyClassification: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessFederalSupplyClassificationFormView').modal('show');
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
                        this.domain.createMapSource();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    prevRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridDataResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.federalsupplyclassification.federalsupplyclassificationlist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.federalsupplyclassification.federalsupplyclassificationquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.federalsupplyclassification.federalsupplyclassificationformview');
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

    saveUpdateFederalSupplyClassification(params) {
        return this.dataService.saveUpdateFederalSupplyClassification(params).then(result => result.data);
    }

    deleteFederalSupplyClassification(params) {
        return this.dataService.deleteFederalSupplyClassification(params).then(result => result.data);
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].FEDERAL_SUPPLY_CLASSIFICATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default FederalSupplyClassificationController;