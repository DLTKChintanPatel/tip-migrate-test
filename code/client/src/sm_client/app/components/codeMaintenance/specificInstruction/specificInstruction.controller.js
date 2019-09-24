// LINT_TAG 26AACC8B30EC63B2E617D548C12A1C8C38668EFDB18DF53DF5FED06E481496BB
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openRouteCodeFindForm } from '../../common/routeCodeFindForm/routeCodeFindForm.controller';

class SpecificInstructionController extends ComponentController {
    constructor(name, dataService, specificInstructionDomain, specificInstructionService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.state = $state;
        this.mdManufacturingPlanDomain = mdManufacturingPlanDomain;
        this.messageDialogBoxService = messageDialogBoxService;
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

        this.domain.accessType = this.userData.menuAccessMap
            .MDfrmSpecificInstructions953.accessType == 'E' ? false : true;

        this.isFromMfgPlan = this.$state.current.name
            .includes('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions');

        this.approvalStateUrl = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionapprovals";
        if (!this.isFromMfgPlan) {
            this.approvalStateUrl = "app.codemaintenance.specificinstructionapprovals";
        }

        this.hideRefreshBtn = false;
        if (!this.isInMfgPlanSpecificInstruction()) {
            this.hideRefreshBtn = true;
            this.hideAddToPlan = true;
            this.mdManufacturingPlanDomain = {};
        }

        this.initStateForManufacturingPlan();
    }

    refreshSpecificInstructionsList() {
        this.specificInstructionScope.$broadcast('MANUFACTURING_PLAN_RECORD_CHANGED');
    }

    isInMfgPlanSpecificInstruction() {
        let currentUrl = this.state.current.name;
        return !(currentUrl.includes('app.codemaintenance.specificinstruction'));
    }

    initStateForManufacturingPlan() {
        if (this.isInMfgPlanSpecificInstruction()) {
            this.domain.hideField = {
                "routeCode":      true,
                "routingNumber":  true,
                "planNumber":     false,
                "approvalStatus": false,
                "approvalType":   false,
                "planRevision":   false
            };

            this.urlNavigateToQuery = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionquery";
            this.urlNavigateToList = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist";
            this.urlNavigateToDetails = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails";
        } else {
            this.domain.hideField = {
                "routeCode":      false,
                "routingNumber":  false,
                "planNumber":     true,
                "approvalStatus": true,
                "approvalType":   true,
                "planRevision":   true
            };

            this.urlNavigateToQuery = "app.codemaintenance.specificinstruction.specificinstructionquery";
            this.urlNavigateToList = "app.codemaintenance.specificinstruction.specificinstructionlist";
            this.urlNavigateToDetails = "app.codemaintenance.specificinstruction.specificinstructiondetails";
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
        let state = null;
        if (this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions")) {
            state = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodequery";
        } else {
            state = "app.operationcode.operationcodequery";
        }
        this.$state.go( state,
            { "operationCode": (this.domain.currentSelectedSpecificInstructionRecord ? this.domain.currentSelectedSpecificInstructionRecord.operationCode : null) });
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    addSpecificInstructionToPlan() {
        this.showWarningMessage("ADD_SPECIFIC_INSTRUCTION_TO_PLAN_WARNING", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let params =  {
                    "snSpecificInstruction": {
                        ...this.domain.currentSelectedSpecificInstructionRecord,
                        "planNumber":         this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber,
                        "planRevision":       this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision,
                        "planApprovalStatus": this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus
                    },
                    "isSpecificInstructionDetailUpdated": true,
                    "businessUnit":                       this.userData.businessUnit,
                    "isFromManufacturingPlan":            true
                };

                this.specificInstructionService.saveOrUpdateSpecificInstructionData(params).then(data => {
                    if (data.message ) {
                        let warningMessage = data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(response => {
                                //@TODO Set Focus on code
                            });
                    } else {
                        let currentSpecificInstruction = this.domain.currentSelectedSpecificInstructionRecord;
                        let index = this.domain.specificInstructionGridData.indexOf(currentSpecificInstruction);
                        if (index != -1) {
                            this.domain.specificInstructionGridData[index] = data.snSpecificInstruction;
                            this.domain.currentSelectedSpecificInstructionRecord = this.domain.specificInstructionGridData[index];
                            this.specificInstructionScope.$broadcast('SPECIFIC_INSTRUCTION_RECORD_UPDATED');
                        }
                    }
                });
            }
        });
    }

    disableAddToPlan () {
        return angular.equals(this.domain.currentSelectedSpecificInstructionRecord, {})
        || this.domain.currentSelectedSpecificInstructionRecord.planNumber != null
        || this.objectIsEmpty(this.mdManufacturingPlanDomain)
        || this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
        || this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus != "NEW";
    }

    goToRoutingOperationSteps() {
        this.mdManufacturingPlanDomain.currentSelectedSpecificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord;
        this.$state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingopstep');
    }
}

export default SpecificInstructionController;
