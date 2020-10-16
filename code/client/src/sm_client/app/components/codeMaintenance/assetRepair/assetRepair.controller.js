// LINT_TAG 219043293FE1B0344AF9CECF7771FA7C582D3C52D2F4B64EC35F88C92156430E
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class AssetRepairController extends CodeMaintenanceController {
    constructor(assetrepairservice, dataService, $state, assetrepairdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('assetsStatus', dataService, assetrepairdomain, $state, $stateParams, $q, $scope);
        this.domain = assetrepairdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.assetRepairService = assetrepairservice;
        this.vari = this.dataService.returnLanguage();
        if (messageDialogBoxService) {
            this.domain.messageDialogBoxService = messageDialogBoxService;
        }

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        super.activate();

        this.getGtType();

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
            "isNew":            false,
            "businessUnit":     this.userData.businessUnit,
            "toolNum":          this.domain.currentSelectedRecord.toolNum,
            "repairStartDate":  this.domain.currentSelectedRecord.repairStartDate,
            "repairHrs":        this.domain.currentSelectedRecord.repairHrs,
            "repairEndDate":    this.domain.currentSelectedRecord.repairEndDate,
            "repairCost":       this.domain.currentSelectedRecord.repairCost,
            "repairCode":       this.domain.currentSelectedRecord.repairCode,
            "loginid":          this.domain.currentSelectedRecord.loginid,
            "repairMtsn":       this.domain.currentSelectedRecord.repairMtsn,
            "ncsn":             this.domain.currentSelectedRecord.ncsn,
            "repairedBy":       this.domain.currentSelectedRecord.repairedBy,
            "repairSn":         this.domain.currentSelectedRecord.repairSn,
            "workOrder":        this.domain.currentSelectedRecord.workOrder,
            "attachmentGrp":    this.domain.currentSelectedRecord.attachmentGrp,
            "gtype":            this.domain.currentSelectedRecord.gtype,
            "replaceByToolNum": this.domain.currentSelectedRecord.replaceByToolNum,
            "purchaseOrder":    this.domain.currentSelectedRecord.purchaseOrder,
            "ncRequired":       this.domain.currentSelectedRecord.ncRequired,
            "replaceAction":    this.domain.currentSelectedRecord.replaceAction,
            "RStatus":          "I",
        };

        this.deleteAssetRepair( params )
            .then( data => {
                $log.info( 'deleteAssetRepair: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessassetRepairFormView').modal('show');
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index != -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    if (this.domain.currentGridResults.length > 0) {
                        this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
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
            "isNew":            false,
            "businessUnit":     this.userData.businessUnit,
            "toolNum":          this.domain.currentSelectedRecord.toolNum,
            "repairStartDate":  this.domain.currentSelectedRecord.repairStartDate,
            "repairHrs":        this.domain.currentSelectedRecord.repairHrs,
            "repairEndDate":    this.domain.currentSelectedRecord.repairEndDate,
            "repairCost":       this.domain.currentSelectedRecord.repairCost,
            "repairCode":       this.domain.currentSelectedRecord.repairCode,
            "loginid":          this.domain.currentSelectedRecord.loginid,
            "repairMtsn":       this.domain.currentSelectedRecord.repairMtsn,
            "ncsn":             this.domain.currentSelectedRecord.ncsn,
            "repairedBy":       this.domain.currentSelectedRecord.repairedBy,
            "repairSn":         this.domain.currentSelectedRecord.repairSn,
            "workOrder":        this.domain.currentSelectedRecord.workOrder,
            "attachmentGrp":    this.domain.currentSelectedRecord.attachmentGrp,
            "gtype":            this.domain.currentSelectedRecord.gtype,
            "replaceByToolNum": this.domain.currentSelectedRecord.replaceByToolNum,
            "purchaseOrder":    this.domain.currentSelectedRecord.purchaseOrder,
            "ncRequired":       this.domain.currentSelectedRecord.ncRequired,
            "replaceAction":    this.domain.currentSelectedRecord.replaceAction,
            "RStatus":          "A",
        };

        this.deleteAssetRepair( params )
            .then( data => {
                $log.info( 'deleteAssetRepair: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessassetRepairFormView').modal('show');
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index != -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    if (this.domain.currentGridResults.length > 0) {
                        this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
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
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.assetrepair.assetrepairlist');
    }

    navToQueryTab() {
        this.$state.go('app.assetrepair.assetrepairquery');
    }

    navToFormViewTab() {
        this.$state.go('app.assetrepair.assetrepairformview');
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

    deleteAssetRepair(params) {
        return this.dataService.saveUpdateAssetRepair(params).then(result => result.data);
    }

    getGtType() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "gtType":       this.userData.gtData.gtype
        };
        this.dataService.getGtType(params).then(result => {
            this.domain.gtSetup = result.data.gtType;
        });
    }
}

export default AssetRepairController;
