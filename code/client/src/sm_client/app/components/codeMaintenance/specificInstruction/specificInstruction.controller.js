// LINT_TAG D98C3842388A0B421D6F16D56A9C7B0D6CF05AE70CF6F7F03683C4D4C2029EF2
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openRouteCodeFindForm } from '../../common/routeCodeFindForm/routeCodeFindForm.controller';

class SpecificInstructionController extends ComponentController {
    constructor(name, dataService, specificInstructionDomain, specificInstructionService, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.specificInstructionScope = $scope;
        this.domain = specificInstructionDomain;
        this.specificInstructionService = specificInstructionService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.userData.menuAccessMap.SNfrmSnSpecInstruct218) {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_SPECIFIC_INSTRUCTIONS;
            this.$state.go('error', { "data": this.warningMessage });
        }
    }

    setRecord(record) {
        this.domain.currentSelectedSpecificInstructionRecord = record;
        this.specificInstructionScope.$broadcast('SPECIFIC_INSTRUCTION_RECORD_CHANGED');
    }

    auditTrail() {
        this.specificInstructionScope.$broadcast('AUDIT_TRAIL');
    }

    copyHeader() {
        this.specificInstructionScope.$broadcast('COPY_HEADER');
    }

    // Navigation
    prevRecord() {
        if (this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentSpecificInstructionGridResults[this.domain.currentRecordIndex], this.Scope);
        }
    }

    nextRecord() {
        if (this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentSpecificInstructionGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentSpecificInstructionGridResults[this.domain.currentRecordIndex], this.Scope);
        }
    }

    firstRecord() {
        if (this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentSpecificInstructionGridResults[this.domain.currentRecordIndex], this.Scope);
        }
    }

    lastRecord() {
        if (this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentSpecificInstructionGridResults.length - 1;
            this.setRecord(this.domain.currentSpecificInstructionGridResults[this.domain.currentRecordIndex], this.Scope);
        }
    }

    createNewSpecificInstruction() {
        this.specificInstructionScope.$broadcast('CREATE_SPECIFIC_INSTRUCTION');
    }

    deleteSpecificInstruction() {
        this.specificInstructionScope.$broadcast('DELETE_SPECIFIC_INSTRUCTION');
    }

    saveData() {
        this.specificInstructionScope.$broadcast('SAVE_DATA');
    }

    cancelData() {
        this.specificInstructionScope.$broadcast('CANCEL_CHANGES');
    }

    reactivateSpecificInstruction() {
        this.specificInstructionScope.$broadcast('REACTIVATE_SPECIFIC_INSTRUCTION');
    }

    openPartNumber() {
        openPartNumberFindForm(this);
    }

    partNumberFindFormGridClickOK(partNumberSelectedRows) {
        angular.element("#partNumberQuery").modal("hide");
        if (partNumberSelectedRows.length > 0) {
            this.domain.currentSelectedSpecificInstructionRecord.partNumber = partNumberSelectedRows[0].partNumber;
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
        this.domain.currentSelectedSpecificInstructionRecord.operationCode = selectRow[0].operationCode;
    }

    openWorkOrderFindForm () {
        angular.element("#WorkOrderFind").modal("show");
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind ( selectedRow ) {
        angular.element("#WorkOrderFind").modal("hide");
        this.domain.currentSelectedSpecificInstructionRecord.workOrder = selectedRow.workOrder;
    }

    openRouteCodeFindForm() {
        angular.element('#routeCodeQuery').modal('show');
        openRouteCodeFindForm(this);
    }

    routeCodeFindFormGridClickOK(selectedRow) {
        angular.element('#routeCodeQuery').modal('hide');
        this.domain.currentSelectedSpecificInstructionRecord.routeCode = selectedRow.routeCode;
        this.domain.currentSelectedSpecificInstructionRecord.routeNumber = selectedRow.routeNumber;
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if ( goingToState == "app.codemaintenance.specificinstruction.specificinstructiondetails" ) {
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

    openOperationCodeDetails() {
        this.$state.go("app.operationcode.operationcodequery",
            { "operationCode": (this.domain.currentSelectedSpecificInstructionRecord ? this.domain.currentSelectedSpecificInstructionRecord.operationCode : null) });
    }
}

export default SpecificInstructionController;
