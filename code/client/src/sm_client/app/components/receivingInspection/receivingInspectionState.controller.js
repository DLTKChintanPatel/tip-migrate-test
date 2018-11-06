// LINT_TAG E9CB4447A87E0E382BD0FFD87F5A1159FBA2B53AD66EB1CF50B93FEA322C4C81
'use strict';
import ReceivingInspectionController from './receivingInspection.controller'

class ReceivingInspectionStateController extends ReceivingInspectionController {
    constructor(dataService, receivingInspectionDomain, receivingInspectionService, $state, $stateParams, $q, $scope, $timeout){
        super('receivingInspection', receivingInspectionService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope,$timeout);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentReceivingInspectionGridResults && this.domain.currentReceivingInspectionGridResults.length > 1 && this.domain.currentRIIndex > 0) {
            this.domain.currentRIIndex--;
            this.setRecord(this.domain.currentReceivingInspectionGridResults[this.domain.currentRIIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentReceivingInspectionGridResults && this.domain.currentReceivingInspectionGridResults.length > 1 && this.domain.currentRIIndex < this.domain.currentReceivingInspectionGridResults.length - 1) {
            this.domain.currentRIIndex++;
            this.setRecord(this.domain.currentReceivingInspectionGridResults[this.domain.currentRIIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentReceivingInspectionGridResults && this.domain.currentReceivingInspectionGridResults.length > 1) {
            this.domain.currentRIIndex = 0;
            this.setRecord(this.domain.currentReceivingInspectionGridResults[this.domain.currentRIIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentReceivingInspectionGridResults && this.domain.currentReceivingInspectionGridResults.length > 1) {
            this.domain.currentRIIndex = this.domain.currentReceivingInspectionGridResults.length - 1;
            this.setRecord(this.domain.currentReceivingInspectionGridResults[this.domain.currentRIIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRI = record;
        this.segmentScope.$broadcast('RECEIVING_INSPECTION_RECORD_CHANGED');
    }

    allowFirst(){
        return this.domain.currentRIIndex != 0 && this.domain.currentReceivingInspectionGridResults.length;
    }
    
    allowPrev(){
        return this.domain.currentRIIndex != 0 && this.domain.currentReceivingInspectionGridResults.length;
    }
    
    allowNext(){
        return this.domain.currentRIIndex != this.domain.currentReceivingInspectionGridResults.length-1 && this.domain.currentReceivingInspectionGridResults.length;
    }

    allowLast() {
        return this.domain.currentRIIndex != this.domain.currentReceivingInspectionGridResults.length-1 && this.domain.currentReceivingInspectionGridResults.length;
    }

    cancelChanges() {
        this.segmentScope.$broadcast('CANCEL_RECEIVING_INSPECTION_CHANGES');
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_RECEIVING_INSPECTION_CHANGES');
    }
}

export default ReceivingInspectionStateController;