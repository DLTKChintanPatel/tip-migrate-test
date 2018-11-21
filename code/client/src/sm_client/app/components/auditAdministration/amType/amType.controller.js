// LINT_TAG F22B0D07E96325F69E09587E4A4B141D3B49818B65E881D5EACB2543F33E3AE2
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class AmTypeController extends ComponentController {
    constructor(name, amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = amTypeDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.amTypeService = amTypeService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

    }

    setRecord(record){
        this.domain.currentSelectedRecord = record;
        this.Scope.$broadcast('AM_TYPE_RECORD_CHANGED');
    }

    firstRecord() {
        if (this.domain.amTypeGridData && this.domain.amTypeGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.amTypeGridData[this.domain.currentRecordIndex]);
        }
    }

    prevRecord() {
        if (this.domain.amTypeGridData && this.domain.amTypeGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.amTypeGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.amTypeGridData && this.domain.amTypeGridData.length > 1 && this.domain.currentRecordIndex < this.domain.amTypeGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.amTypeGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.amTypeGridData && this.domain.amTypeGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.amTypeGridData.length - 1;
            this.setRecord(this.domain.amTypeGridData[this.domain.currentRecordIndex]);
        }
    }

    updateSaveAmTypeRecord() {
        const params = {
            amType: this.domain.currentSelectedRecord,
            isDeleting: false
        }

        return this.amTypeService
            .updateSaveAmTypeRecord(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    angular.element('#amTypeWarningModal').modal('show');
                } else {
                    if (this.domain.newRecord) {
                        this.domain.amTypeGridData.push(data.amType);
                        this.domain.amTypeGridOriginalData = angular.copy(this.amTypeGridData);
                    } else {
                        this.domain.amTypeGridData[this.domain.currentRecordIndex] = data.amType;
                    }
                    this.domain.clearFlags();
                }
            })
    }

    openDeleteConfirmModal() {
        if ( !this.domain.newRecord && this.domain.currentSelectedRecord ) {
            this.warningYesNoMessage = this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_RECORD;
            angular.element( '#amTypeYesNoParentWarningModal' ).modal( 'show' );
        }
    }

    softWarningMessageClickYes() {
        this.deleteAmTypeRecord();
    }

    deleteAmTypeRecord() {
        const params = {
            amType: this.domain.currentSelectedRecord,
            isDeleting: true
        }

        return this.amTypeService
            .updateSaveAmTypeRecord(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    angular.element('#amTypeWarningModal').modal('show');
                } else {
                    this.domain.amTypeGridData.splice(this.domain.currentRecordIndex, 1);
                    this.domain.clearFlags();
                    this.$state.go('app.amtype.amtypelist');
                }
            })
    }

    cancelChanges() {
        this.domain.clearFlags();
        this.domain.amTypeGridData = this.domain.amTypeGridOriginalData;
    }

    createNewAmType() {
        this.domain.newRecord = true;
        const newAuditType = {
            amTypePk: 0,
            auditTypeCode: '',
            typeDesc: '',
            schedDateRelTo: 'C'
        };

        this.domain.amTypeGridData.push(newAuditType);
        this.domain.currentSelectedRecord = newAuditType;
        this.domain.currentRecordIndex = this.domain.amTypeGridData.length - 1;
        this.dataChanged();
        this.$state.go('app.amtype.amtypeactivation');
    }

    dataChanged() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    toggleHistory() {
        this.domain.showHistory = !this.domain.showHistory;
        this.loadAuditTypeListGridData().then(() => {
            this.Scope.$broadcast('AM_SHOW_HISTORY_CHANGED');
        });
    }

    loadAuditTypeListGridData() {
        let dataPromise;
        if (!this.domain.showHistory) {
            let params = {
                businessUnit: this.userData.businessUnit
            }
            dataPromise = this.amTypeService.getAmTypeCurrentList(params);
        } else {
            const params = {
                auditTypeCode: this.domain.currentSelectedRecord.auditTypeCode,
                businessUnit: this.userData.businessUnit
            };
            dataPromise = this.amTypeService.getAuditTypeHistory(params);
        }

        return dataPromise.then(data => {
            if(data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if(data.amTypes) {
                    this.domain.amTypeGridData = data.amTypes;
                    if (data.amTypes.length) {
                        this.domain.currentSelectedRecord = this.domain.amTypeGridData[0];
                        this.domain.currentRecordIndex = 0;
                    }
                } else {
                    this.domain.amTypeGridData = [];
                }
                this.domain.amTypeGridOriginalData = angular.copy(this.domain.amTypeGridData);
                this.domain.firstLoad = true;
            }
        });
    }
}

export default AmTypeController;