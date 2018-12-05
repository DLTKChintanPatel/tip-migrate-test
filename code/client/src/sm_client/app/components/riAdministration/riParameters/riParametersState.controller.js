// LINT_TAG B14E11746BF384D1B760F100E7A99FDE02D4B614561C2F8DAA50DAFB50B5E28B
'use strict';
import RiParametersController from './riParameters.controller';
class RiParametersStateController extends RiParametersController {
    constructor(dataService, riParametersDomain, riParametersService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('riParameters', riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope,$timeout);
        this.scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.activate();
    }

    activate(){
        super.activate();
    }

    prevRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal();
            return;
        }

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1 && this.domain.currentRevisionHistoryIndex > 0) {
            this.domain.currentRevisionHistoryIndex--;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal();
            return;
        }

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1 && this.domain.currentRevisionHistoryIndex < this.domain.currentRevisionHistoryGridResults.length - 1) {
            this.domain.currentRevisionHistoryIndex++;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal();
            return;
        }

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1) {
            this.domain.currentRevisionHistoryIndex = 0;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal();
            return;
        }

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1) {
            this.domain.currentRevisionHistoryIndex = this.domain.currentRevisionHistoryGridResults.length - 1;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    setRecord(record) {
        this.domain.loadRiSetupByRevision = true;
        this.domain.currentSelectedRevision = record;
        this.domain.currentRiSetupSn = this.domain.currentSelectedRevision.risetupSn;
        this.segmentScope.$broadcast('RI_REVISION_HISTORY_RECORD_CHANGED');
    }

    allowFirst(){
        return !this.domain.recordIsEdited && this.domain.currentRevisionHistoryIndex != 0 && this.domain.currentRevisionHistoryGridResults.length;
    }
    
    allowPrev(){
        return !this.domain.recordIsEdited && this.domain.currentRevisionHistoryIndex != 0 && this.domain.currentRevisionHistoryGridResults.length;
    }
    
    allowNext(){
        return !this.domain.recordIsEdited && this.domain.currentRevisionHistoryIndex != this.domain.currentRevisionHistoryGridResults.length-1 && this.domain.currentRevisionHistoryGridResults.length;
    }

    allowLast() {
        return !this.domain.recordIsEdited && this.domain.currentRevisionHistoryIndex != this.domain.currentRevisionHistoryGridResults.length-1 && this.domain.currentRevisionHistoryGridResults.length;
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
        this.domain.currentSelectedRevision = angular.copy(this.domain.riSetup);
        this.domain.currentRiSetupSn = this.domain.currentSelectedRevision.risetupSn;
        this.segmentScope.$broadcast('CANCEL_RI_PARAMETERS_CHANGES');
    }

    clickPlus() {
        let max = 0;
        if (this.domain.revisionHistoryData && this.domain.revisionHistoryData.length) {
            this.domain.revisionHistoryData.forEach(revision => {
                max = max > revision.risetupSn ? max : revision.risetupSn;
            });
            if (this.domain.currentSelectedRevision.risetupSn < max) {
                this.showCreateConfirmModal(max + 1);
            } else {
                this.createRevision(max + 1);
            }
        } else {
            this.createRevision();
        }
    }

    showCreateConfirmModal(newRevisionNumber) {
        this.confirmMessage = 'SELECTING_A_PREVIOUS_REVISION_WILL_REVERT_ALL_PARAMETERS_TO_MATCH_THE_SETTING_OF_THE_HIGHLIGHTED_EARLIER_REVISION_DO_YOU_WISH_TO_CONTINUE';
        this.confirmMessage = this.vari[0][this.confirmMessage] ? this.vari[0][this.confirmMessage] : this.confirmMessage;
        this.messageDialogBoxService.show(this.confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.createRevision(newRevisionNumber);
            }
        });
    }

    createRevision(newRevisionNumber = 1) {
        let newList = [];
        let  newRevision;
        if (this.domain.revisionHistoryData.length){
            newRevision = angular.copy(this.domain.currentSelectedRevision);
            newRevision.risetupSn = newRevisionNumber;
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
        if (this.$state.current.name.includes('revisionhistory')) {
            this.$state.go('app.riparameters.activation');
        }
        this.segmentScope.$broadcast('CREATE_RI_PARAMETER_REVISION');
    }

    saveChanges() {
        let params = {
            riSetup: this.domain.currentSelectedRevision,
            pageFooterText: this.domain.currentSelectedRevision.pageFooterText,
        };
        if (this.domain.identificationUILayoutChanged) {
            params.screenName = this.domain.identificationScreenName;
            params.layoutObject = this.domain.identificationUILayout;
        }
        if (this.domain.commentsTextUpdated && this.domain.actualCommentsText != this.domain.currentSelectedRevision.commentsText) {
            params.commentsText = this.domain.currentSelectedRevision.commentsText;
            params.commentsChanged = true;
        }
        if (this.domain.pageHeaderTextUpdated && this.domain.actualPageHeaderText != this.domain.currentSelectedRevision.pageHeaderText) {
            params.pageHeaderText = this.domain.currentSelectedRevision.pageHeaderText;
            params.pageHeaderChanged = true;
        }
        if (this.domain.pageFooterTextUpdated && this.domain.actualPageFooterText != this.domain.currentSelectedRevision.pageFooterText) {
            params.pageFooterText = this.domain.currentSelectedRevision.pageFooterText;
            params.pageFooterChanged = true;
        }
        this.riParametersService.createRevision(params).then(data => {
            if (data.message) {
                let message = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.cancelChanges();
                this.getRiSetup().then(() => {
                    this.domain.loadRevisionHistoryGrid();
                    this.domain.loadRevisions = false;
                    this.segmentScope.$broadcast('RI_SETUP_LOADED');
                });
            }
        });
    }

    warningClickOk() {
        // TODO:
    }

}

export default RiParametersStateController;