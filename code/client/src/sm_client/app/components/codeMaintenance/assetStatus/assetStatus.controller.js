// LINT_TAG DD417784AF4104C5E930A7723E10B0DB35A00F9D81DAA5CE5B3EE97A9C97DDF9
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class AssetStatusController extends CodeMaintenanceController {
    constructor(assetstatusservice, dataService, $state, assetstatusdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('assetStatus', dataService, assetstatusdomain, $state, $stateParams, $q, $scope);
        this.domain = assetstatusdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.assetStatusService = assetstatusservice;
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
            "isNew":                  this.domain.newRecord,
            "businessUnit":           this.userData.businessUnit,
            "gtStatusCode":           record.gtStatusCode,
            "statusDesc":             record.statusDesc,
            "status":                 "A",
            "preventModUsage":        record.preventModUsage,
            "preventTransChkOut":     record.preventTransChkOut,
            "recalcCalDueChkOutEmp":  record.recalcCalDueChkOutEmp,
            "recalcCalDueChkOutSup":  record.recalcCalDueChkOutSup,
            "recalcCalDueTransOut":   record.recalcCalDueTransOut,
            "preventToolsFromReport": record.preventToolsFromReport,
            "preventCalib":           record.preventCalib
        };
        let self = this;
        this.saveUpdateAssetStatus( params )
            .then( data => {
                $log.info( 'saveUpdateAssetStatus: ', data );
                if ( data.message ) {
                    this.warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistAssetStatusForm').modal('show');
                } else {
                    if ( self.domain.newRecord == true ) {
                        self.domain.originalGridData.push(params);
                        self.domain.currentGridResults.push(params);
                        self.domain.currentRecordIndex = self.domain.currentGridResults.length - 1;
                        self.domain.currentSelectedRecord = params;
                    } else {
                        // self.domain.originalGridData[self.domain.currentRecordIndex].statusDesc = data.statusDesc;
                        // self.domain.originalGridData[self.domain.currentRecordIndex].revisedBy = data.revisedBy;
                        // self.domain.originalGridData[self.domain.currentRecordIndex].dateRevised = data.dateRevised;
                    }
                    self.domain.currentSelectedRecord.gtStatusCode = data.gtStatusCode;
                    self.domain.currentSelectedRecord.statusDesc = data.statusDesc;
                    self.domain.currentSelectedRecord.revisedBy = data.revisedBy;
                    self.domain.currentSelectedRecord.dateRevised = this.frmtDateToDate(data.dateRevised);

                    self.domain.currentSelectedRecord.preventModUsage = data.preventModUsage == "T" ? "T" : "F";
                    self.domain.currentSelectedRecord.preventTransChkOut = data.preventTransChkOut == "T" ? "T" : "F";
                    self.domain.currentSelectedRecord.recalcCalDueChkOutEmp = data.recalcCalDueChkOutEmp == "T" ? "T" : "F";
                    self.domain.currentSelectedRecord.recalcCalDueChkOutSup = data.recalcCalDueChkOutSup == "T" ? "T" : "F";
                    self.domain.currentSelectedRecord.recalcCalDueTransOut = data.recalcCalDueTransOut == "T" ? "T" : "F";
                    self.domain.currentSelectedRecord.preventToolsFromReport = data.preventToolsFromReport == "T" ? "T" : "F";
                    self.domain.currentSelectedRecord.preventCalib = data.preventCalib == "T" ? "T" : "F";
                    self.domain.saveCancel();
                    self.segmentScope.$broadcast('RECORD_CHANGED');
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
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        let self = this;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment(self);
            }
        });
    }

    deleteSegment(self) {
        let params = {
            "isNew":                  false,
            "businessUnit":           self.userData.businessUnit,
            "gtStatusCode":           self.domain.currentSelectedRecord.gtStatusCode,
            "statusDesc":             self.domain.currentSelectedRecord.statusDesc,
            "status":                 "I",
            "preventModUsage":        self.domain.currentSelectedRecord.preventModUsage,
            "preventTransChkOut":     self.domain.currentSelectedRecord.preventTransChkOut,
            "recalcCalDueChkOutEmp":  self.domain.currentSelectedRecord.recalcCalDueChkOutEmp,
            "recalcCalDueChkOutSup":  self.domain.currentSelectedRecord.recalcCalDueChkOutSup,
            "recalcCalDueTransOut":   self.domain.currentSelectedRecord.recalcCalDueTransOut,
            "preventToolsFromReport": self.domain.currentSelectedRecord.preventToolsFromReport,
            "preventCalib":           self.domain.currentSelectedRecord.preventCalib
        };
        self.deleteAssetStatusQueryScreen( params )
            .then( data => {
                $log.info( 'deleteAssetStatusQueryScreen: ', data );
                if ( data.message ) {
                    let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.originalGridData.splice(self.domain.currentRecordIndex, 1);
                    if (self.domain.originalGridData.length == 0) {
                        this.domain.deleteOrReactivateDataFinished = true;
                        this.navToQueryTab();
                    }
                    if (self.domain.originalGridData.length > 0) {
                        if (self.domain.currentRecordIndex == 0) {
                            self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.currentRecordIndex];
                        } else {
                            self.domain.currentRecordIndex--;
                            self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.currentRecordIndex];
                        }
                        self.domain.saveCancel();
                        self.segmentScope.$broadcast('DELETE_DATA');
                    } else {
                        self.domain.currentSelectedRecord = null;
                        self.domain.saveCancel();
                        self.navToQueryTab();
                    }
                }
            } );
    }

    reactivateSegment() {
        let params = {
            "isNew":                  false,
            "businessUnit":           this.userData.businessUnit,
            "gtStatusCode":           this.domain.currentSelectedRecord.gtStatusCode,
            "statusDesc":             this.domain.currentSelectedRecord.statusDesc,
            "status":                 "A",
            "preventModUsage":        this.domain.currentSelectedRecord.preventModUsage,
            "preventTransChkOut":     this.domain.currentSelectedRecord.preventTransChkOut,
            "recalcCalDueChkOutEmp":  this.domain.currentSelectedRecord.recalcCalDueChkOutEmp,
            "recalcCalDueChkOutSup":  this.domain.currentSelectedRecord.recalcCalDueChkOutSup,
            "recalcCalDueTransOut":   this.domain.currentSelectedRecord.recalcCalDueTransOut,
            "preventToolsFromReport": this.domain.currentSelectedRecord.preventToolsFromReport,
            "preventCalib":           this.domain.currentSelectedRecord.preventCalib
        };
        let self = this;
        this.deleteAssetStatusQueryScreen( params ).then( data => {
            $log.info( 'deleteAssetStatusQueryScreen: ', data );
            if ( data.message ) {
                let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.originalGridData.splice(self.domain.currentRecordIndex, 1);
                if (self.domain.originalGridData.length == 0) {
                    this.domain.deleteOrReactivateDataFinished = true;
                    this.navToQueryTab();
                }
                if (self.domain.originalGridData.length > 0) {
                    if (self.domain.currentRecordIndex == 0) {
                        self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.currentRecordIndex];
                    } else {
                        self.domain.currentRecordIndex--;
                        self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.currentRecordIndex];
                    }
                    self.domain.saveCancel();
                    self.segmentScope.$broadcast('DELETE_DATA');
                } else {
                    self.domain.currentSelectedRecord = null;
                    self.domain.saveCancel();
                    self.navToQueryTab();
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
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.assetstatus.assetstatuslist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.assetstatus.assetstatusquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.assetstatus.assetstatusformview');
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

    saveUpdateAssetStatus(params) {
        return this.dataService.saveUpdateAssetStatus(params).then(result => result.data);
    }

    deleteAssetStatusQueryScreen(params) {
        return this.dataService.deleteAssetStatus(params).then(result => result.data);
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].ASSET_STATUS);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default AssetStatusController;
