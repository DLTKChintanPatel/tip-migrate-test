// LINT_TAG EEA715B0A623B5D7280C7882C65A917F07A9F4501377BD1552DBEE809186A5DD
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class CommodityCodeController extends CodeMaintenanceController {
    constructor(commoditycodeservice, dataService, $state, commoditycodedomain, $stateParams, $q, $scope, $compile, messageDialogBoxService) {
        super('commodityCode', dataService, commoditycodedomain, $state, $stateParams, $q, $scope, $compile);
        this.domain = commoditycodedomain;
        this.Scope = $scope.vm;
        this.$compile = $compile;
        this.$scope = $scope;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.commodityCodeService = commoditycodeservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.validateUnAuthorizedAccess("MDfrmCommodity953", "NOT_AUTHORIZED");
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
            "isNew":          this.domain.newRecord,
            "commRecord":     record,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };

        this.saveUpdateCommodityCode( params )
            .then( data => {
                $log.info( 'saveUpdateCommodityCode: ', data );
                if ( data.message ) {
                    this.parentScope.warningMessageParent = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.parentScope.warningMessageParent = this.parentScope.warningMessageParent.replace("%1%", this.vari[0].COMMODITY_CODE);
                    angular.element('#warningMessCommodityCodeParent').modal('show');
                } else {
                    this.domain.currentSelectedRecord = data.commRecord;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.commRecord );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = data.commRecord;
                    }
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
        this.navToFormViewTab();
        this.domain.createRecord();
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment() {
        let params = {
            "isNew":          false,
            "commRecord":     this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.commRecord.RStatus = "I";

        this.saveUpdateCommodityCode( params )
            .then( data => {
                $log.info( 'saveUpdateCommodityCode: ', data );
                if ( data.message ) {
                    this.warningMessageParent = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessageParent = this.warningMessageParent.replace("%1%", this.vari[0].COMMODITY_CODE);
                    angular.element('#warningMessCommodityCodeParent').modal('show');
                } else {
                    let originalGridIndex = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (originalGridIndex != -1) {
                        this.domain.originalGridData.splice(originalGridIndex, 1);
                        this.domain.commodityCodeListGridResult.splice(originalGridIndex, 1);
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
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].COMMODITY_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "isNew":          false,
                        "commRecord":     this.domain.currentSelectedRecord,
                        "businessUnit":   this.userData.businessUnit,
                        "isReactivating": true
                    };
                    params.commRecord.RStatus = "A";

                    this.saveUpdateCommodityCode( params )
                        .then( data => {
                            $log.info( 'saveUpdateCommodityCode: ', data );
                            if ( data.message ) {
                                params.commRecord.RStatus = "I";
                                this.warningMessageParent = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                                this.warningMessageParent = this.warningMessageParent.replace("%1%", this.vari[0].COMMODITY_CODE);
                                angular.element('#warningMessCommodityCodeParent').modal('show');
                            } else {
                                let originalGridIndex = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                                if (originalGridIndex != -1) {
                                    this.domain.originalGridData.splice(originalGridIndex, 1);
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
            });
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.commodityCodeListGridResult[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.commodityCodeListGridResult[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.commodityCodeListGridResult[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.commodityCodeListGridResult.length - 1;
        this.setRecord(this.domain.commodityCodeListGridResult[this.domain.currentRecordIndex]);
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return this.domain.commodityCodeListGridResult && !this.domain.recordEdited && this.domain.currentRecordIndex > 0 && this.domain.commodityCodeListGridResult.length > 1;
    }

    allowNext () {
        return this.domain.commodityCodeListGridResult && !this.domain.recordEdited && this.domain.currentRecordIndex < ( this.domain.commodityCodeListGridResult.length - 1 );
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.commoditycode.commoditycodelist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.commoditycode.commoditycodequery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.commoditycode.commoditycodeformview');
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

    saveUpdateCommodityCode(params) {
        return this.dataService.saveUpdateCommodityCode(params).then(result => result.data);
    }
}

export default CommodityCodeController;
