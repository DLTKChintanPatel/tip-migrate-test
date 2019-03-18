// LINT_TAG 45041D927BEF1E055CE0BA9C8018B070205598E5E37C6E29ECA41C53DAF634F3
'use strict';
import $log from 'hlog';
import AmPassFailCodeController from '../amPassFailCode.controller';

class AmPassFailCodeFormController extends AmPassFailCodeController {
    constructor(amPassFailCodeFormService, dataService, $state, auditobjectivecommentsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('amPassFailCodeForm', dataService, auditobjectivecommentsdomain, amPassFailCodeFormService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.amPassFailCodeFormService = amPassFailCodeFormService;

        var self = this;

        

        $scope.$on('AMPF_RECORD_CREATE', function (event, arg) {
            self.createNewPfCode();

        });

        $scope.$on('AMPF_RECORD_SAVE', function (event, arg) {
            self.saveRecord();
        });

        $scope.$on('AMPF_RECORD_CANCEL', function (event, arg) {
            self.changeCancel();
        });

        $log.info("state: ", this.state);
        if (this.state.params.isNew) {
            this.createNewPfCode();
        }

    }

    validateRecord() {
        let result = false;
        if (this.domain.currentAmPfRecord) {
            let rec = this.domain.currentAmPfRecord;
            if (rec.businessUnit && rec.pfCode && rec.pfCodeStatus && rec.businessUnit == this.userData.businessUnit) {
                result = true;
            }
            if (!rec.pfCode) {
                let warningMessage = this.vari[0].PLEASE_ENTER_PASSFAIL_TO_CONTINUE;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            if (!rec.pfCodeStatus) {
                let warningMessage = this.vari[0].PLEASE_ENTER_STATUS_TO_CONTINUE;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
        return result;
    }

    saveRecord() {
        if (this.validateRecord()) {
            let params = angular.copy(this.domain.currentAmPfRecord);
            let isNew = (params.amPfCodesPk ? false : true);
            let self = this;
            this.saveAmPfCode(params).then(data => {
                $log.info("saveAmPfCode result: ", data);
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.setCurrentAmPf(data.amPfCodesRec, self.userData.businessUnit);

                    if (isNew) {
                        self.domain.currentRecordIndex = self.domain.amPfListGridData.push(self.domain.origAmPfRecord) - 1;
                    } else {
                        self.domain.amPfListGridData[self.domain.currentRecordIndex] = self.domain.origAmPfRecord;
                    }
                }
            });
        }
    }

    enableRecord() {
        let params = angular.copy(this.domain.currentAmPfRecord);
        params.rStatus = 'A';

        this.amPassFailCodeFormService.saveComment().then(data => {
            self.domain.recordChanged = false;

            self.domain.amPfListGridData.splice(self.domain.currentRecordIndex, 1);
            if (self.domain.amPfListGridData.length == self.domain.currentRecordIndex) {
                self.domain.currentRecordIndex--;
            }
            self.domain.origAmPfRecord = self.domain.amPfListGridData[self.domain.currentRecordIndex];
            self.domain.currentAmPfRecord = angular.copy(self.domain.origAmPfRecord);
        });
    }

    changeCancel() {
        this.domain.setCurrentAmPf(this.domain.origAmPfRecord, this.userData.businessUnit);
    }

    

}

export default AmPassFailCodeFormController;