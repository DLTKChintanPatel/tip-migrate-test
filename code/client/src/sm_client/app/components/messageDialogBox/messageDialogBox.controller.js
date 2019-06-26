// LINT_TAG 4D67ACAC489A76748B0490A7735047335770D567FC647CC841F36F6A7D80CA9A
'use strict';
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
        switch (modalMode) {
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
                break;
            case this.enum.MESSAGE_DIALOG_BOX.OKCANCEL:
                this.showOk = true;
                this.showCancel = true;
                break;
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