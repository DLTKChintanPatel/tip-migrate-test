// LINT_TAG CB6AEC61F60361EE089EB790936BED2B2323ACD487BBCF56ED6B35BC3C577A1B
'use strict';
import $log from 'hlog';
import AmEscalationController from '../amEscalation.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';


class AmEscalationFormController extends AmEscalationController {
    constructor(amEscalationFormService, dataService, $state, amescalationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('amEscalationForm', dataService, amescalationdomain, amEscalationFormService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.amEscalationFormService = amEscalationFormService;

        var self = this;

        $scope.$on('AM_ESC_RECORD_SAVE', function (event, arg) {
            self.saveRecord();
        });

        $scope.$on('AM_ESC_RECORD_CANCEL', function (event, arg) {
            self.changeCancel();
        });

    }

    validateRecord() {
        let result = false;
        if (this.domain.currentEscRecord) {
            let rec = this.domain.currentEscRecord;
            if (rec.businessUnit && rec.amRecordPk && rec.amsn && rec.auditType && rec.businessUnit == this.userData.businessUnit) {
                result = true;
            }
            
        }
        return result;
    }

    saveRecord() {
        if (this.validateRecord()) {
            let params = angular.copy(this.domain.currentEscRecord);
            if(this.domain.currentEscRecord.lastEscLoginid) {
                params.lastEscLoginid = this.domain.currentEscRecord.lastEscLoginid.toLowerCase();
            }
            let self = this;
            this.amEscalationFormService.updateEscalation(params).then(data => {
                $log.info("updateEscalation result: ", data);
                if (data.message) {
                    let warningMessage = self.getVariMessage(data.message);
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if(data.success) {
                        self.domain.setCurrentEsc(self.domain.currentEscRecord);

                        self.domain.amEscalationGridData[self.domain.currentRecordIndex] = self.domain.origEscRecord;
                    } else {
                        let warningMessage = self.vari[0].UNABLE_TO_SAVE;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        self.domain.setCurrentEsc(this.domain.origEscRecord);
                    }
                }
            });
        }
    }

    changeCancel() {
        this.domain.setCurrentEsc(this.domain.origEscRecord);
    }

    openLoginFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        this.domain.currentEscRecord.lastEscLoginid = data[0].loginId;
        this.domain.markChanged();
    }

}

export default AmEscalationFormController;
