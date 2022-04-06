// LINT_TAG 93A277535EAB2BF7901AA2532245903D8D8D53F26CBB4B289DB8A5A37D82395D
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';

class TitleOccupationController extends ComponentController {
    constructor(name, dataService, titleOccupationDomain, titleOccupationService, $state, $stateParams, $q, $scope, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.titleOccupationScope = $scope;
        this.domain = titleOccupationDomain;
        this.titleOccupationService = titleOccupationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        let accessType = this.userData.menuAccessMap.ACfrmAcPersonnelTitle330.accessType;
        if (accessType == 'E') {
            this.readOnly = false;
        } else {
            this.readOnly = true;
        }
    }

    setRecord(record) {
        this.domain.currentSelectedTitleOccupationRecord = record;
        this.titleOccupationScope.$broadcast('TITLE_OCCUPATION_RECORD_CHANGED');
    }

    auditTrail() {
        this.titleOccupationScope.$broadcast('AUDIT_TRAIL');
    }

    // Navigation
    prevRecord() {
        if (this.domain.currentTitleOccupationGridResults && this.domain.currentTitleOccupationGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentTitleOccupationGridResults[this.domain.currentRecordIndex], this.Scope);
        }
    }

    nextRecord() {
        if (this.domain.currentTitleOccupationGridResults && this.domain.currentTitleOccupationGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentTitleOccupationGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentTitleOccupationGridResults[this.domain.currentRecordIndex], this.Scope);
        }
    }

    firstRecord() {
        if (this.domain.currentTitleOccupationGridResults && this.domain.currentTitleOccupationGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentTitleOccupationGridResults[this.domain.currentRecordIndex], this.Scope);
        }
    }

    lastRecord() {
        if (this.domain.currentTitleOccupationGridResults && this.domain.currentTitleOccupationGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentTitleOccupationGridResults.length - 1;
            this.setRecord(this.domain.currentTitleOccupationGridResults[this.domain.currentRecordIndex], this.Scope);
        }
    }

    allowPrev () {
        return ( this.domain.currentTitleOccupationGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 );
    }

    allowNext () {
        return ( this.domain.currentTitleOccupationGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentTitleOccupationGridResults.length - 1 ) );
    }

    createNewTitleOccupation() {
        this.titleOccupationScope.$broadcast('CREATE_TITLE_OCCUPATION');
    }

    deleteData() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRecord();
                }
            });
    }

    deleteRecord() {
        let rStatus = "I";
        let record = this.domain.currentSelectedTitleOccupationRecord;
        let params = {
            "acPersonnelTitlePk": record.acPersonnelTitlePk,
            "personnelTitle":     record.personnelTitle,
            "personnelTitleDesc": record.personnelTitleDesc,
            "rStatus":            rStatus,
            "reactivate":         false
        };
        this.dataService.saveOrUpdateTitleOccupationData(params).then(data => {
            if (data.data.message) {
                let warningMessage = data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    saveData() {
        this.titleOccupationScope.$broadcast('SAVE_DATA');
    }

    cancelData() {
        this.titleOccupationScope.$broadcast('CANCEL_CHANGES');
    }

    reactivateTitleOccupation() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].REPORTED_BY_OCCUPATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    // this.titleOccupationScope.$broadcast('REACTIVATE_TITLE_OCCUPATION');
                    this.reactivateRecord(this.domain.currentSelectedTitleOccupationRecord, "A");
                }
            });
    }

    removeFromGrid() {
        let index = this.domain.titleOccupationGridData.findIndex(item => item.personnelTitle === this.domain.currentSelectedTitleOccupationRecord.personnelTitle);
        if (index != -1) {
            this.domain.titleOccupationGridData.splice(index, 1);
        }
        if (this.domain.currentTitleOccupationGridResults.length > 0) {
            this.domain.currentTitleOccupationGridResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedTitleOccupationRecord = this.domain.currentTitleOccupationGridResults[this.domain.currentRecordIndex];
            this.domain.saveCancel();
            this.titleOccupationScope.$broadcast('DELETE_TITLE_OCCUPATION');
        }
        if (this.domain.titleOccupationGridData.length === 0) {
            this.domain.currentSelectedTitleOccupationRecord = null;
            this.domain.saveCancel();
            this.$state.go("app.codemaintenance.titleoccupation.titleoccupationquery");
        }
    }

    openPartNumber() {
        openPartNumberFindForm(this);
    }

    partNumberFindFormGridClickOK(partNumberSelectedRows) {
        angular.element("#partNumberQuery").modal("hide");
        if (partNumberSelectedRows.length > 0) {
            this.domain.currentSelectedTitleOccupationRecord.partNumber = partNumberSelectedRows[0].partNumber;
        }
    }

    openOperationFindForm() {
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push( "APPLIES_TO_ROUTING" );
        angular.element("#OperationFind").modal("show");
        openOperationFindForm( this, findFormParams );
    }

    selectOperationFind(selectRow) {
        angular.element("#OperationFind").modal("hide");
        this.domain.currentSelectedTitleOccupationRecord.operationCode = selectRow[0].operationCode;
    }

    openWorkOrderFindForm () {
        angular.element("#WorkOrderFind").modal("show");
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind ( selectedRow ) {
        angular.element("#WorkOrderFind").modal("hide");
        this.domain.currentSelectedTitleOccupationRecord.workOrder = selectedRow.workOrder;
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if ( goingToState == "app.codemaintenance.titleoccupation.titleoccupationdetails" ) {
            return false;
        }
        return true;
    }

    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        var str = "" + (date.getMonth() + 1);
        var pad = "00";
        var month = pad.substring(0, pad.length - str.length) + str;
        str = "" + date.getDate();
        var day = pad.substring(0, pad.length - str.length) + str;
        pad = "0000";
        str = "" + date.getFullYear();
        var year = pad.substring(0, pad.length - str.length) + str;
        let frmtDate = (month + '/' + day + '/' + year);
        return frmtDate;
    }

    reactivateRecord(record, rStatus) {
        let params = {
            "acPersonnelTitlePk": record.acPersonnelTitlePk,
            "personnelTitle":     record.personnelTitle,
            "personnelTitleDesc": record.personnelTitleDesc,
            "rStatus":            rStatus,
            "reactivate":         rStatus == "A"
        };
        this.dataService.saveOrUpdateTitleOccupationData(params).then(data => {
            if (data.data.message) {
                let warningMessage = this.getVariMessage(data.data.message);
                //DUPLICATE_RECORD_IN_OTHER_BU
                warningMessage = warningMessage.replace("%1%", this.vari[0].TITLE_OCCUPATION);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.isDataModified = false;
                this.domain.saveDataDisable = true;

                if (this.domain.titleOccupationGridData.length) {
                    this.domain.currentSelectedTitleOccupationRecord = {};
                    this.domain.titleOccupationGridData.splice(this.domain.currentRecordIndex, 1);
                    this.$state.go('app.codemaintenance.titleoccupation.titleoccupationlist', {}, { "reload": 'app.codemaintenance.titleoccupation.titleoccupationlist' });
                }
            }
        });
    }
}

export default TitleOccupationController;
