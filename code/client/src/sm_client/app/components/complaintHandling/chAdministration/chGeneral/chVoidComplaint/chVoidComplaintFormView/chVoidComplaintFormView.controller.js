// LINT_TAG 8E0201F211C45FD258C5F704F836D705701830FB176E06ADC1C5CD7AA1B2C148
'use strict';
import $log from 'hlog';
import ChVoidComplaintController from '../chVoidComplaint.controller'

class ChVoidComplaintFormViewController extends ChVoidComplaintController {
    constructor(chVoidComplaintFormViewService, dataService, $state, chVoidComplaintDomain, $stateParams, $q, $scope, $location, $timeout, chVoidComplaintService, messageDialogBoxService) {
        super("chVoidComplaintFormView", chVoidComplaintService, dataService, $state, chVoidComplaintDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.chVoidComplaintFormViewService = chVoidComplaintFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.chVoidComplaintService = chVoidComplaintService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.timeout = $timeout;
    }

    clickVoidComplaint() {
        this.messageDialogBoxService.show(this.getVariMessage("WARNING_ONCE_YOU_VOID_A_CH_NUMBER_YOU_CANNOT_UNDO_THE_VOID_ARE_YOU_SURE_YOU_WANT_TO_VOID_THIS_RECORD"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.voidComplaint();
            }
        });
    }

    voidComplaint() {
        let params = {
            chsn: this.domain.currentSelectedRecord.chsn,
            businessUnit: this.userData.businessUnit
        };
        this.chVoidComplaintFormViewService.chVoidChIdentificationStatus(params).then(data => {
            if (data.message) {
                let message = this.getVariMessage(data.message);
                message.replace('%1%', this.domain.currentSelectedRecord.chStatus);
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = this.domain.originalGridData.filter(row => ((row.chsn != params.chsn) || (row.businessUnit != params.businessUnit)));
                this.domain.currentChVoidComplaintGridResults = this.domain.currentChVoidComplaintGridResults.filter(row => ((row.chsn != params.chsn) || (row.businessUnit != params.businessUnit)));
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.currentChVoidComplaintGridResults[0] ? this.domain.currentChVoidComplaintGridResults[0] : {};
            }
        });
    }
}

export default ChVoidComplaintFormViewController;
