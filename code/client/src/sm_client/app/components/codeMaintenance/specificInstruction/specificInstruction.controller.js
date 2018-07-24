'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class SpecificInstructionController extends ComponentController{
    constructor(name, dataService, specificInstructionDomain, specificInstructionService, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.specificInstructionScope = $scope;
        this.domain = specificInstructionDomain;
        this.specificInstructionService = specificInstructionService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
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
        };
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
        let frmtDate = (month + '/' + day + '/' +  year);
        return frmtDate;
    }

}

export default SpecificInstructionController;
