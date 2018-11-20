// LINT_TAG 9FB93458ABD833A43EC99EA33F15FFD3542C988A0B21105CA2219E70FBE29AA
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

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1 && this.domain.currentRevisionHistoryIndex > 0) {
            this.domain.currentRevisionHistoryIndex--;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1 && this.domain.currentRevisionHistoryIndex < this.domain.currentRevisionHistoryGridResults.length - 1) {
            this.domain.currentRevisionHistoryIndex++;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1) {
            this.domain.currentRevisionHistoryIndex = 0;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1) {
            this.domain.currentRevisionHistoryIndex = this.domain.currentRevisionHistoryGridResults.length - 1;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRevision = record;
        this.segmentScope.$broadcast('RI_REVISION_HISTORY_RECORD_CHANGED');
    }

    allowFirst(){
        return this.domain.currentRevisionHistoryIndex != 0 && this.domain.currentRevisionHistoryGridResults.length;
    }
    
    allowPrev(){
        return this.domain.currentRevisionHistoryIndex != 0 && this.domain.currentRevisionHistoryGridResults.length;
    }
    
    allowNext(){
        return this.domain.currentRevisionHistoryIndex != this.domain.currentRevisionHistoryGridResults.length-1 && this.domain.currentRevisionHistoryGridResults.length;
    }

    allowLast() {
        return this.domain.currentRevisionHistoryIndex != this.domain.currentRevisionHistoryGridResults.length-1 && this.domain.currentRevisionHistoryGridResults.length;
    }

    canCreate() {
        return !this.domain.isScreenReadOnly && !this.domain.recordIsEdited;
    }

    canSave() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
    }

    canCancel() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
    }

    cancelChanges() {
        this.domain.cancelChanges();
        this.domain.revisionHistoryData.splice(0, 1);
        this.domain.currentRevisionHistoryIndex = 0;
        this.domain.currentSelectedRevision = this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex];
        this.segmentScope.$broadcast('CANCEL_RI_PARAMETERS_CHANGES');
    }

    createRevision() {
        let newList = [];
        let  newRevision;
        if (this.domain.revisionHistoryData.length){
            newRevision = angular.copy(this.domain.currentSelectedRevision);
            newRevision.risetupSn = newRevision.risetupSn + 1;
            newRevision.revisedBy = this.userData.loginId;
        } else {
            newRevision = this.getDefaultValue();
            newRevision.risetupSn = 1;
            newRevision.revisedBy = this.userData.loginId;
        }
        newList.push(newRevision);
        this.domain.revisionHistoryData = newList.concat(this.domain.revisionHistoryData);
        this.domain.currentRevisionHistoryIndex = 0;
        this.domain.currentSelectedRevision = newRevision;
        this.domain.recordIsEdited = true;
        this.$state.go('app.riparameters.activation');
    }

    saveChanges() {
        let params = {
            riSetup: this.domain.currentSelectedRevision
        };
        console.log(params);
        this.riParametersService.createRevision(params).then(data =>{
           this.domain.cancelChanges();
           this.segmentScope.$broadcast('SAVE_RI_PARAMETERS_CHANGES');
        });
    }

    warningClickOk() {
        // TODO:
    }

}

export default RiParametersStateController;