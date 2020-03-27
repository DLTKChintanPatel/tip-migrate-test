// LINT_TAG C347321D81030D967009E3662F6F9C38AF71AABBFC71CECB6CD67C8891936B38
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class SupplierStatusController extends CodeMaintenanceController {
    constructor(supplierstatusservice, dataService, $state, supplierstatusdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('supplierStatus', dataService, supplierstatusdomain, $state, $stateParams, $q, $scope);
        this.domain = supplierstatusdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.supplierStatusService = supplierstatusservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        this.isBUDeltekIntegrated = this.getBUIntegratedInterfaceInfo("DELTEK");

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
        if (!this.domain.newRecord) {
            let params = {
                "statusCode":         record.statusCode,
                "statusDesc":         record.statusDesc,
                "loginId":            this.userData.loginId,
                "supplierStatus":     record.supplierStatus,
                "appliesToSupplier":  record.appliesToSupplier,
                "appliesToPart":      record.appliesToPart,
                "appliesToCommodity": record.appliesToCommodity,
                "pnAslStatus":        record.pnAslStatus,
                "businessUnit":       this.userData.businessUnit
            };
            this.dataService.updateSupplierStatus(params)
                .then(data => {
                    data = data.data;
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.segmentScope.$emit("SET_WARNING_MESS", data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.domain.currentSelectedRecord = data.srValidStatus;
                        if ( this.domain.newRecord == true ) {
                            this.domain.originalGridData.push( data.srValidStatus );
                            this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                        } else {
                            this.domain.originalGridData[this.domain.currentRecordIndex] = data.srValidStatus;
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('RECORD_CHANGED');
                    }
                });
        } else {
            let params = {
                "statusCode":         record.statusCode,
                "statusDesc":         record.statusDesc,
                "loginId":            this.userData.loginId,
                "supplierStatus":     record.supplierStatus,
                "appliesToSupplier":  record.appliesToSupplier,
                "appliesToPart":      record.appliesToPart,
                "appliesToCommodity": record.appliesToCommodity,
                "pnAslStatus":        record.pnAslStatus,
                "businessUnit":       this.userData.businessUnit

            };
            this.dataService.createSupplierStatus(params).then(data => {
                data = data.data;
                $log.info('Received: ', data);
                if (data.message) {
                    if (data.message == "DUPLICATE_SUPPLIER_STATUS") {
                        this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].DUPLICATE_SUPPLIER_STATUS);
                        angular.element('#warningMess').modal('show');
                    } else if (data.message == "INACTIVE_SUPPLIER_STATUS_CODE_ACCESSED") {
                        this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].INACTIVE_SUPPLIER_STATUS_CODE_ACCESSED);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.segmentScope.$emit("SET_WARNING_MESS", data.message);
                        angular.element('#warningMess').modal('show');
                    }
                } else {
                    this.domain.currentSelectedRecord = data.srValidStatus;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.srValidStatus );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = data.srValidStatus;
                    }
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('RECORD_CHANGED');
                }
            });
        }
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
            "supplierStatus": this.domain.currentSelectedRecord.supplierStatus,
            "statusDesc":     this.domain.currentSelectedRecord.statusDesc,
            "isCodeDeleting": true,
            "businessUnit":   this.domain.currentSelectedRecord.businessUnit
        };
        this.dataService.deleteSupplierStatus(params).then(data => {
            $log.info('Received: ', data);
            data = data.data;
            if (data.message && data.message == "SUPPLIER_STATUS_IS_BEING_USED") {
                this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].SUPPLIER_STATUS_IS_BEING_USED);
                angular.element('#warningMess').modal('show');
            } else if (data.message) {
                this.segmentScope.$emit("SET_WARNING_MESS", data.message);
                angular.element('#warningMess').modal('show');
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
                    this.navToQueryTab();
                }
            }
        });
    }

    reactivateSegment() {
        $log.info('reactivating Ccode');
        let params = {
            "supplierStatus": this.domain.currentSelectedRecord.supplierStatus,
            "statusDesc":     this.domain.currentSelectedRecord.statusDesc,
            "businessUnit":   this.domain.currentSelectedRecord.businessUnit
        };
        this.dataService.reactivateSupplierStatus(params).then(data =>{
            data = data.data;
            if (data.message && data.message == "SUPPLIER_STATUS_NOT_FOUND") {
                this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].SUPPLIER_STATUS_NOT_FOUND);
                angular.element('#warningMess').modal('show');
            } else if (data.message) {
                this.segmentScope.$emit("SET_WARNING_MESS", data.message);
                angular.element('#warningMess').modal('show');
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
                    this.navToQueryTab();
                }
            }
        });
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
        this.$state.go('app.codemaintenance.supplierstatus.supplierstatuslist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.supplierstatus.supplierstatusquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.supplierstatus.supplierstatusformview');
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].SUPPLIER_STATUS);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }

    getBUIntegratedInterfaceInfo(mrpType) {
        let params = {
            "businessUnit": this.userData.businessUnit
        };

        return this.supplierStatusService.getIntegratedInterfaceInformation(params).then(data => {
            if (data.message) {
                this.scope.$emit("SET_WARNING_MESS", data.message);
                angular.element('#warningMess').modal('show');
                return false;
            } else {
                return data.interfaceProfileToBuDTO.find(x => x.mrpType == mrpType) ? true : false;
            }
        });
    }
}

export default SupplierStatusController;
