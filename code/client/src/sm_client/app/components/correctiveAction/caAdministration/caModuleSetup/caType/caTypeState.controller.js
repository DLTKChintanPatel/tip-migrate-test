// LINT_TAG BA4C9A6558E1AF05F15113E7DEDAD0B09D22F0394519CBD24DB145B29D7B1689
'use strict';
import CaTypeController from './caType.controller'

class CaTypeStateController extends CaTypeController {
    constructor(dataService, caTypeDomain, caTypeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('caType', caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }

    prevRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.caTypeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.caTypeGridResults.length - 1;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    createNewCaType() {
        this.domain.newRecord = true;
        //this.$state.go('app.codemaintenance.caType.caTypeformview');
        //this.Scope.$broadcast('CREATE_WORK_SHIFT_RECORD');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            type: this.domain.currentSelectedRecord.type,
            businessUnit: this.userData.businessUnit
        }
        this.caTypeService.deleteCaTypeRecord(params).then(data => {
            if(data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        })
    }

    removeFromGrid() {
        if(this.domain.caTypeGridData.length > 0) {
            let index = this.domain.caTypeGridData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
            if(index != -1) {
                this.domain.caTypeGridData.splice(index, 1);
                index = this.domain.caTypeGridOriginalData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.caTypeGridOriginalData.splice(index, 1);
                index = this.domain.caTypeGridResults.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.caTypeGridResults.splice(index, 1);
                this.createMapSource();
                if(this.domain.caTypeGridResults.length > 0) {
                    if(this.domain.caTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

    saveChanges() {
        this.convertDataForServer(this.domain.currentSelectedRecord);
        let params = {
            caTypeRecord: this.domain.currentSelectedRecord,
            businessUnit: this.userData.businessUnit,
            isNew: this.domain.newRecord
        }
        if(params.caTypeRecord.type && params.caTypeRecord.type != '') {
            this.caTypeService.updateSaveCaTypeRecord(params).then(data => {
                if(data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecordOriginalData = data.caTypeRecord;
                    this.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                    this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                    this.updateCaTypeGridData();
                    this.clearDomainFlags();
                }
            })
        } else {
            this.messageDialogBoxService.show("Enter CA Type", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    updateCaTypeGridData() {
        if(this.domain.currentSelectedRecordOriginalData.typeRev > 1) {
            if(this.domain.caTypeGridOriginalData && this.domain.caTypeGridOriginalData.length > 0) {
                let rowIndex = this.domain.caTypeGridOriginalData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if(rowIndex != -1) {
                    this.domain.caTypeGridOriginalData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
            if(this.domain.caTypeGridData && this.domain.caTypeGridData.length > 0) {
                let rowIndex = this.domain.caTypeGridData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if(rowIndex != -1) {
                    this.domain.caTypeGridData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                    this.createMapSource();
                }
            }
            if(this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 0) {
                let rowIndex = this.domain.caTypeGridResults.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if(rowIndex != -1) {
                    this.domain.caTypeGridResults[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
        }
    }

    cancelChanges() {
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
        this.clearDomainFlags();
        this.scope.$broadcast('CANCEL_CA_TYPE_CHANGES');
    }
}

export default CaTypeStateController;