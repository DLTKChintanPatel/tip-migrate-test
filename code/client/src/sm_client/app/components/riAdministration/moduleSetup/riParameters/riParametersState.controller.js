// LINT_TAG 32BF8934B1F0354DF0C8CD720DED1060CB10BFDEC1CAC616FD2E7CEAA1524372
'use strict';
import RiParametersController from './riParameters.controller';
class RiParametersStateController extends RiParametersController {
    constructor(dataService, riParametersDomain, riParametersService, $state, $stateParams, $q, $scope, $timeout){
        super('riParameters', riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope,$timeout);
        this.scope = $scope;
        this.timeout = $timeout;
        this.activate();
    }

    activate(){
        super.activate();
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1 && this.domain.currentSelectedRevision > 0) {
            this.domain.currentSelectedRevision--;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentSelectedRevision]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1 && this.domain.currentSelectedRevision < this.domain.currentRevisionHistoryGridResults.length - 1) {
            this.domain.currentSelectedRevision++;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentSelectedRevision]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1) {
            this.domain.currentSelectedRevision = 0;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentSelectedRevision]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1) {
            this.domain.currentSelectedRevision = this.domain.currentRevisionHistoryGridResults.length - 1;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentSelectedRevision]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRevision = record;
        this.segmentScope.$broadcast('RI_REVISION_HISTORY_RECORD_CHANGED');
    }

    allowFirst(){
        return this.domain.currentSelectedRevision != 0 && this.domain.currentRevisionHistoryGridResults.length;
    }
    
    allowPrev(){
        return this.domain.currentSelectedRevision != 0 && this.domain.currentRevisionHistoryGridResults.length;
    }
    
    allowNext(){
        return this.domain.currentSelectedRevision != this.domain.currentRevisionHistoryGridResults.length-1 && this.domain.currentRevisionHistoryGridResults.length;
    }

    allowLast() {
        return this.domain.currentSelectedRevision != this.domain.currentRevisionHistoryGridResults.length-1 && this.domain.currentRevisionHistoryGridResults.length;
    }

    canCreate() {
        return !this.domain.isScreenReadOnly;
    }

    canSave() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
    }

    canCancel() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
    }

    cancelChanges() {
        this.domain.cancelChanges();
        // TODO: this.segmentScope.$broadcast('CANCEL_RI_PARAMETERS_CHANGES');
    }

    createRevision() {
        // TODO:
    }

    saveChanges() {
        // TODO:
    }

    warningClickOk() {
        // TODO:
    }

}

export default RiParametersStateController;