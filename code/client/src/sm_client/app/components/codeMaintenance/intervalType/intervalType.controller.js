// LINT_TAG D85AF96ADBA68DE26407716953481E2ADD4CC579ACE5F181B6B87CFAA645768E
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class IntervalTypeController extends CodeMaintenanceController {
    constructor(intervaltypeservice, dataService, $state, intervaltypedomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('intervalType', dataService, intervaltypedomain, $state, $stateParams, $q, $scope);
        this.domain = intervaltypedomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.intervalTypeService = intervaltypeservice;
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
            "isNew":                    this.domain.newRecord,
            "businessUnit":             record.businessUnit,
            "intervalType":             record.intervalType,
            "intervalDesc":             record.intervalDesc,
            "status":                   "A",
            "alwInterQtyCheckInUpdate": record.alwInterQtyCheckInUpdate,
            "alwInterQtyPmUpdate":      record.alwInterQtyPmUpdate

        };
        this.saveUpdateIntervalType( params )
            .then( data => {
                $log.info( 'saveUpdateIntervalType: ', data );
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].INTERVAL_TYPE);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push(data);
                        this.domain.originalGridDataResults.push(data);
                        this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.findIndex(row => row.intervalType == this.domain.currentSelectedRecord.intervalType && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
                        if (index != -1) {
                            this.domain.originalGridData[index] = data;
                        }
                        this.domain.originalGridDataResults[this.domain.currentRecordIndex] = data;
                    }
                    this.domain.currentSelectedRecord = {};
                    this.domain.currentSelectedRecord.intervalType = data.intervalType;
                    this.domain.currentSelectedRecord.intervalDesc = data.intervalDesc;
                    this.domain.currentSelectedRecord.dateRevised = data.dateRevised;
                    this.domain.currentSelectedRecord.businessUnit = record.businessUnit;
                    this.domain.currentSelectedRecord.revisedBy = data.revisedBy;
                    this.domain.currentSelectedRecord.alwInterQtyCheckInUpdate = data.alwInterQtyCheckInUpdate == "T" ? "T" : "F";
                    this.domain.currentSelectedRecord.alwInterQtyPmUpdate = data.alwInterQtyPmUpdate == "T" ? "T" : "F";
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
            "isNew":                    false,
            "businessUnit":             this.userData.businessUnit,
            "intervalType":             this.domain.currentSelectedRecord.intervalType,
            "intervalDesc":             this.domain.currentSelectedRecord.intervalDesc,
            "status":                   "I",
            "alwInterQtyCheckInUpdate": this.domain.currentSelectedRecord.alwInterQtyCheckInUpdate,
            "alwInterQtyPmUpdate":      this.domain.currentSelectedRecord.alwInterQtyPmUpdate
        };

        this.deleteIntervalType(params)
            .then( data => {
                $log.info('deleteIntervalType: ', data);
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].INTERVAL_TYPE);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeRecordFromGridList();
                }
            } );
    }

    reactivateSegment() {
        let params = {
            "isNew":                    false,
            "businessUnit":             this.userData.businessUnit,
            "intervalType":             this.domain.currentSelectedRecord.intervalType,
            "intervalDesc":             this.domain.currentSelectedRecord.intervalDesc,
            "status":                   "A",
            "alwInterQtyCheckInUpdate": this.domain.currentSelectedRecord.alwInterQtyCheckInUpdate,
            "alwInterQtyPmUpdate":      this.domain.currentSelectedRecord.alwInterQtyPmUpdate
        };
        this.deleteIntervalType(params)
            .then( data => {
                $log.info('deleteIntervalType: ', data);
                if (data.message) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].INTERVAL_TYPE);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeRecordFromGridList();
                }
            } );
    }

    removeRecordFromGridList() {
        let index = this.domain.originalGridData.findIndex(row => row.intervalType == this.domain.currentSelectedRecord.intervalType && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.originalGridDataResults.length > 0) {
            this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex == 0) {
                this.domain.currentSelectedRecord = this.domain.originalGridDataResults[this.domain.currentRecordIndex];
            } else {
                this.domain.currentRecordIndex--;
                this.domain.currentSelectedRecord = this.domain.originalGridDataResults[this.domain.currentRecordIndex];
            }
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
        this.$state.go('app.codemaintenance.intervaltype.intervaltypelist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.intervaltype.intervaltypequery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.intervaltype.intervaltypeformview');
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

    saveUpdateIntervalType(params) {
        return this.dataService.saveUpdateIntervalType(params).then(result => result.data);
    }

    deleteIntervalType(params) {
        return this.dataService.deleteIntervalType(params).then(result => result.data);
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].INTERVAL_TYPE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default IntervalTypeController;
