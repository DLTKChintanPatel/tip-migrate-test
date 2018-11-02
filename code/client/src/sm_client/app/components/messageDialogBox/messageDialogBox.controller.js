// LINT_TAG 342C2E99EFC2399E89C7B3E253D1D126CA4F6E56A0A9B9F6860FFCBC457C834C
'use strict'
import Enums from '../common/enums';

class MessageDialogBoxController {
    constructor($scope, $modalInstance, dataService, message, modalMode, modalHeader) {
        this.enum = new Enums();
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
        this.message = message;
        this.modalHeader = modalHeader;
        this.showNo = false;
        this.showYes = false;
        this.showCancel = false;
        this.showOk = false;
        let self = this;
        switch(modalMode) {
            case this.enum.MESSAGE_DIALOG_BOX.OK: 
                this.showOk = true;
                break;
            case this.enum.MESSAGE_DIALOG_BOX.YESNO:
                this.showYes = true;
                this.showNo = true;
                break;
            case this.enum.MESSAGE_DIALOG_BOX.YESNOCANCEL:
                this.showYes = true;
                this.showNo = true;
                this.showCancel = true;
        }

        this.ok = function(response) {
            $modalInstance.close(self.enum.MESSAGE_DIALOG_BOX[response]);
        };

        this.cancel = function(response) {
            $modalInstance.dismiss(self.enum.MESSAGE_DIALOG_BOX[response]);
        };
    }
}

export default MessageDialogBoxController;