// LINT_TAG A89BD5E7AD6A4EC70F3A180414E043BC12D457071949E66B4FC7C807243C6D0C
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller'
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';

class SpecificInstructionController extends ComponentController{
    constructor(name, dataService, specificInstructionDomain, specificInstructionService, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.state = $state;
        this.dataService = dataService;
        this.specificInstructionScope = $scope;
        this.domain = specificInstructionDomain;
        this.specificInstructionService = specificInstructionService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if(!this.userData.menuAccessMap.SNfrmSnSpecInstruct218){
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_SPECIFIC_INSTRUCTIONS;
            this.$state.go('error', {data: this.warningMessage });
        }
        
        this.initStateForManufacturingPlan();
    }

    isInMfgPlanSpecificInstruction() {
        let currentUrl = this.state.current.name;
        return !(currentUrl.includes('app.codemaintenance.specificinstruction'));
    }

    initStateForManufacturingPlan() {
        if (this.isInMfgPlanSpecificInstruction()) {
            this.domain.hideField = {
                routeCode: true,
                routingNumber: true,
                planNumber: false,
                approvalStatus: false,
                approvalType: false,
                planRevision: false
            };

            this.urlNavigateToQuery = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionquery";
            this.urlNavigateToList = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist";
            this.urlNavigateToDetails = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails";
        } else {
            this.domain.hideField = {
                routeCode: false,
                routingNumber: false,
                planNumber: true,
                approvalStatus: true,
                approvalType: true,
                planRevision: true
            };

            this.urlNavigateToQuery = "app.codemaintenance.specificinstruction.specificinstructionquery";
            this.urlNavigateToList = "app.codemaintenance.specificinstruction.specificinstructionlist";
            this.urlNavigateToDetails = "app.codemaintenance.specificinstruction.specificinstructiondetails";
        }
    }

    setRecord(record){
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
        if(partNumberSelectedRows.length > 0) {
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
        {operationCode : (this.domain.currentSelectedSpecificInstructionRecord ? this.domain.currentSelectedSpecificInstructionRecord.operationCode : null)});
    }

}

export default SpecificInstructionController;
