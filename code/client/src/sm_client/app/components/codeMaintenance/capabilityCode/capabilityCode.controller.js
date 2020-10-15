// LINT_TAG 3474D7FF2A7F1C010A5C7891C7067B4948ACB32D6857670800FF9A55B17C1995
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class CapabilityCodeController extends CodeMaintenanceController {
    constructor(capabilitycodeservice, dataService, $state, capabilitycodedomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('capabilityCode', dataService, capabilitycodedomain, $state, $stateParams, $q, $scope);
        this.domain = capabilitycodedomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.capabilityCodeService = capabilitycodeservice;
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
                "code":                 record.statusCode,
                "description":          record.statusDesc,
                "isDescriptionChanged": true,
                "businessUnit":         record.businessUnit
            };
            this.dataService.updateCapability(params)
                .then(data => {
                    data = data.data;
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.segmentScope.$emit("SET_WARNING_MESS", data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.domain.currentSelectedRecord = data.srpCodeStatus;
                        if ( this.domain.newRecord == true ) {
                            this.domain.originalGridData.push( data.srpCodeStatus );
                            this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                        } else {
                            this.domain.originalGridData[this.domain.currentRecordIndex] = data.srpCodeStatus;
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('RECORD_CHANGED');
                    }
                });
        } else {
            let params = {
                "code":         record.statusCode,
                "description":  record.statusDesc,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.createCapability(params).then(data => {
                data = data.data;
                $log.info('Received: ', data);
                if (data.message) {
                    if (data.message == "INACTIVE_CAPABILITY_CODE_ACCESSED") {
                        this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].INACTIVE_CAPABILITY_CODE_ACCESSED);
                        angular.element('#warningMess').modal('show');
                    } else if (data.message == "CAPABILITY_CODE_DUPLICATE") {
                        this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].CAPABILITY_CODE_DUPLICATE);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.segmentScope.$emit("SET_WARNING_MESS", data.message);
                        angular.element('#warningMess').modal('show');
                    }
                } else {
                    this.domain.currentSelectedRecord = data.srpCodeStatus;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.srpCodeStatus );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = data.srpCodeStatus;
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
            "code":         this.domain.currentSelectedRecord.statusCode,
            "description":  this.domain.currentSelectedRecord.statusDesc,
            "doDeleteCode": true,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.dataService.deleteCapability(params).then(data => {
            $log.info('Received: ', data);
            data = data.data;
            if (data.message && data.message == "CAPABILITY_CODE_BEING_USED") {
                this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].CAPABILITY_CODE_BEING_USED);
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
            "code":         this.domain.currentSelectedRecord.statusCode,
            "description":  this.domain.currentSelectedRecord.statusDesc,
            "loginId":      this.userData.loginId,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.dataService.reactivateCapability(params).then(data =>{
            data = data.data;
            if (data.message && data.message == "CAPABILITY_CODE_NOT_FOUND") {
                this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].CAPABILITY_CODE_NOT_FOUND);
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
        this.$state.go('app.codemaintenance.capabilitycode.capabilitycodelist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.capabilitycode.capabilitycodequery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.capabilitycode.capabilitycodeformview');
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].CAPABILITY_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default CapabilityCodeController;
