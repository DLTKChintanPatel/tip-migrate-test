// LINT_TAG 4780BE5A907CB3BA8B2BF440AFF457CFC575D2E6BD12A2261D8AD8F1DD659460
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
        this.showWipe = false;
        this.showKeep = false;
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
            case this.enum.MESSAGE_DIALOG_BOX.WIPEKEEPCANCEL:
                this.showWipe = true;
                this.showKeep = true;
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