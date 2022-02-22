// LINT_TAG B433EFDEDE11C273EFD86C5E2496ED89BA1788AFA061C3986BD8965D93CEDE0B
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
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].TOOLCONSUMABLE_STATUS);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let assetStatus = data;
                    assetStatus.dateRevised = this.frmtDateToDate(assetStatus.dateRevised);
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(assetStatus);
                        this.domain.currentGridResults.push(assetStatus);
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, assetStatus);
                        }
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = assetStatus;
                    }
                    this.domain.currentSelectedRecord = assetStatus;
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
        if (this.$state.current.name.includes('assetstatusformview')) {
            this.segmentScope.$broadcast('CREATE_DATA');
        } else {
            this.navToFormViewTab();
        }
    }

    triggerDelete() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        let self = this;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteOrReactivateSegment(self, 'I');
            }
        });
    }

    deleteOrReactivateSegment(self, status) {
        let params = {
            "isNew":                  false,
            "businessUnit":           self.userData.businessUnit,
            "gtStatusCode":           self.domain.currentSelectedRecord.gtStatusCode,
            "statusDesc":             self.domain.currentSelectedRecord.statusDesc,
            "status":                 status,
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
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].TOOLCONSUMABLE_STATUS);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.removeFromGrid();
                }
            } );
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.currentGridResults.length > 0) {
            this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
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
                    this.deleteOrReactivateSegment(this, 'A');
                }
            });
    }
}

export default AssetStatusController;
