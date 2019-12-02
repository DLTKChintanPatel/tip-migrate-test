// LINT_TAG F35460DCA1CBA5DB1369C9827B436A5E384C9766B74E844A8B492DB1DC7263CA
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class IndustrialSecurityClassificationController extends CodeMaintenanceController {
    constructor(industrialsecurityclassificationservice, dataService, $state, industrialsecurityclassificationdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('industrialSecurityClassification', dataService, industrialsecurityclassificationdomain, $state, $stateParams, $q, $scope);
        this.domain = industrialsecurityclassificationdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.industrialSecurityClassificationService = industrialsecurityclassificationservice;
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
            "isNew":                  this.domain.newRecord,
            "businessUnit":           this.userData.businessUnit,
            "industrialSecClass":     record.industrialSecClass,
            "industrialSecClassDesc": record.industrialSecClassDesc,
            "status":                 "A"
        };
        this.saveUpdateIndustrialSecurityClassification( params )
            .then( data => {
                $log.info( 'saveUpdateIndustrialSecurityClassification: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessIndustrialSecurityClassificationFormView').modal('show');
                } else {
                    if ( this.domain.newRecord == true ) {
                        //this.domain.originalGridData.push(data.assetRecord);
                        this.domain.originalGridData.push(data);
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                        this.domain.currentSelectedRecord.industrialSecClass = data.industrialSecClass;
                        this.domain.currentSelectedRecord.industrialSecClassDesc = data.industrialSecClassDesc;
                        this.domain.currentSelectedRecord.revisedBy = data.revisedBy;
                        this.domain.currentSelectedRecord.dateRevised = data.dateRevised;
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex].industrialSecClass   = data.industrialSecClass;
                        this.domain.originalGridData[this.domain.currentRecordIndex].industrialSecClassDesc   = data.industrialSecClassDesc;
                        this.domain.originalGridData[this.domain.currentRecordIndex].revisedBy   = data.revisedBy;
                        this.domain.originalGridData[this.domain.currentRecordIndex].dateRevised   = data.dateRevised;
                    }
                    this.domain.currentSelectedRecord.industrialSecClass = data.industrialSecClass;
                    this.domain.currentSelectedRecord.industrialSecClassDesc = data.industrialSecClassDesc;
                    this.domain.currentSelectedRecord.revisedBy = data.revisedBy;
                    this.domain.currentSelectedRecord.dateRevised = data.dateRevised;
                    //this.domain.viewOnly = true;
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
            "isNew":                  false,
            "businessUnit":           this.userData.businessUnit,
            "industrialSecClass":     this.domain.currentSelectedRecord.industrialSecClass,
            "industrialSecClassDesc": this.domain.currentSelectedRecord.industrialSecClassDesc,
            "status":                 "I"
        };

        this.deleteIndustrialSecurityClassification(params)
            .then( data => {
                $log.info('deleteIndustrialSecurityClassification: ', data);
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessIndustrialSecurityClassificationFormView').modal('show');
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
            } );
    }

    reactivateSegment() {
        let params = {
            "isNew":                  false,
            "businessUnit":           this.userData.businessUnit,
            "industrialSecClass":     this.domain.currentSelectedRecord.industrialSecClass,
            "industrialSecClassDesc": this.domain.currentSelectedRecord.industrialSecClassDesc,
            "status":                 "A"
        };
        this.deleteIndustrialSecurityClassification(params)
            .then( data => {
                $log.info('deleteIndustrialSecurityClassification: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessIndustrialSecurityClassification').modal('show');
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
        this.$state.go('app.codemaintenance.industrialsecurityclassification.industrialsecurityclassificationlist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.industrialsecurityclassification.industrialsecurityclassificationquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.industrialsecurityclassification.industrialsecurityclassificationformview');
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

    saveUpdateIndustrialSecurityClassification(params) {
        return this.dataService.saveUpdateIndustrialSecurityClassification(params).then(result => result.data);
    }

    deleteIndustrialSecurityClassification(params) {
        return this.dataService.deleteIndustrialSecurityClassification(params).then(result => result.data);
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].INDUSTRIAL_SECURITY_CLASSIFICATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default IndustrialSecurityClassificationController;
