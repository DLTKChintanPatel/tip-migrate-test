// LINT_TAG BE64043463933E0EB759B8787B81ABC5B7B468A9A23361D6C5D74DEE6F6ABF24
'use strict';
import ReceivingInspectionController from './receivingInspection.controller'
import {openRIInitiationModal} from './receivingInspectionModals/RIInitiation/RIInitiation.controller';
class ReceivingInspectionStateController extends ReceivingInspectionController {
    constructor(dataService, receivingInspectionDomain, receivingInspectionService, $state, $stateParams, $q, $scope, $timeout){
        super('receivingInspection', receivingInspectionService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope,$timeout);
        this.scope = $scope;
        this.timeout = $timeout;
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

    canSave() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
    }

    canCancel() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
    }

    cancelChanges() {
        this.domain.cancelChanges();
        // TODO: this.segmentScope.$broadcast('CANCEL_RECEIVING_INSPECTION_CHANGES');
    }

    saveChanges() {
        let Promises = [];
        if (this.domain.isIdentificationTabEdited) {
            let params = angular.copy(this.domain.modifiedRiIdentRec);
            params.riRecord.dateInsp = this.dateToFrmtDate(new Date(params.riRecord.dateInsp));
            let promise = this.receivingInspectionService.updateRiIdentificationRecord(params).then(data => {
                if(data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.riIdentRec = angular.copy(this.domain.modifiedRiIdentRec);
                    this.domain.clearIdentificationTab();
                }
            });
            Promises.push(promise);
        }
        Promise.all(Promises).then(results => {
            if (!this.domain.checkEditStatusForAllTab()) {
                this.timeout(()=>{
                    this.domain.cancelChanges();
                },0);
            }
        });
        this.segmentScope.$broadcast('SAVE_RECEIVING_INSPECTION_CHANGES');
    }

    openInitiationModal(){
        openRIInitiationModal(this);
    }

    RIInitiationClickOK(data) {
        let value = this;
    }
}

export default ReceivingInspectionStateController;