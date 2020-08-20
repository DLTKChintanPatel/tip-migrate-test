// LINT_TAG A63D485F59053C32E3C4418C0415F0C791F7C7E0B53C0F1B4AB65B683E01B7F9
'use strict';
import $log from 'hlog';
import ChVoidComplaintController from '../chVoidComplaint.controller';

class ChVoidComplaintFormViewController extends ChVoidComplaintController {
    constructor(chVoidComplaintFormViewService, dataService, $state, chVoidComplaintDomain, $stateParams, $q, $scope, $location, $timeout, chVoidComplaintService, messageDialogBoxService) {
        super("chVoidComplaintFormView", chVoidComplaintService, dataService, $state, chVoidComplaintDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.chVoidComplaintFormViewService = chVoidComplaintFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.chVoidComplaintService = chVoidComplaintService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.timeout = $timeout;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
    }

    clickVoidComplaint() {
        this.messageDialogBoxService.show(this.getVariMessage("WARNING_ONCE_YOU_VOID_A_CH_NUMBER_YOU_CANNOT_UNDO_THE_VOID_ARE_YOU_SURE_YOU_WANT_TO_VOID_THIS_RECORD"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                angular.element('#voidCommentModal').modal('show');
            }
        });
    }

    voidComplaint() {
        let params = {
            "chsn":         this.domain.currentSelectedRecord.chsn,
            "commentText":  this.domain.currentSelectedRecord.voidComment,
            "businessUnit": this.userData.businessUnit
        };
        this.chVoidComplaintFormViewService.chVoidChIdentificationStatus(params).then(data => {
            if (data.message) {
                let message = this.getVariMessage(data.message);
                message = message.replace('%1%', this.domain.currentSelectedRecord.chStatus);
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = this.domain.originalGridData.filter(row => ((row.chsn != params.chsn) || (row.businessUnit != params.businessUnit)));
                this.domain.currentChVoidComplaintGridResults = this.domain.currentChVoidComplaintGridResults.filter(row => ((row.chsn != params.chsn) || (row.businessUnit != params.businessUnit)));
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.currentChVoidComplaintGridResults[0] ? this.domain.currentChVoidComplaintGridResults[0] : {};
            }
        });
    }

    disableVoid() {
        return this.domain.screenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRecord);
    }
}

export default ChVoidComplaintFormViewController;
