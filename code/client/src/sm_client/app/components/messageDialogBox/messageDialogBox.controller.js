// LINT_TAG F77E1C0B83799684AB28918ADE685AD7DFE9A254C135F7BAFD857F58F7452151
'use strict'
import Enums from '../common/enums';

class MessageDialogBoxController {
    constructor($scope, $uibModalInstance, dataService, message, modalMode, modalHeader) {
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
            $uibModalInstance.close(self.enum.MESSAGE_DIALOG_BOX[response]);
        };

        this.cancel = function(response) {
            $uibModalInstance.dismiss(self.enum.MESSAGE_DIALOG_BOX[response]);
        };
    }
}

export default MessageDialogBoxController;