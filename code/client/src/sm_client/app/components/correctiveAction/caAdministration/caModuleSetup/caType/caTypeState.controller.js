// LINT_TAG FAA10BEF4008A519918826FCD09C0D8B3A92AD6B328F363B8E5295788F50D819
'use strict';
import CaTypeController from './caType.controller'

class CaTypeStateController extends CaTypeController {
    constructor(dataService, caTypeDomain, caTypeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('caType', caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }

    prevRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.caTypeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.caTypeGridResults.length - 1;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    createNewCaType() {
        this.domain.newRecord = true;
        //this.$state.go('app.codemaintenance.caType.caTypeformview');
        //this.Scope.$broadcast('CREATE_WORK_SHIFT_RECORD');
    }

    openDeleteConfirmModal() {
        // let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        // this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
        //     .then(response => {
        //         if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
        //             this.deleteSelectedRecord();
        //         }
        //     });
    }

    deleteSelectedRecord() {
        
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.scope.$broadcast('CANCEL_CA_TYPE_CHANGES');
    }
}

export default CaTypeStateController;