// LINT_TAG 37AEC25FBE003A49CB3228BF6D81BF41D5BE89AA9004796C64561B67B344AA8F
'use strict';
import $log from 'hlog';
import AmPassFailCodeController from '../amPassFailCode.controller';

class AmPassFailCodeFormController extends AmPassFailCodeController {
    constructor(amPassFailCodeFormService, dataService, $state, ampassfailcodedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('amPassFailCodeForm', dataService, ampassfailcodedomain, amPassFailCodeFormService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.amPassFailCodeFormService = amPassFailCodeFormService;

        var self = this;

        this.statusOptions = [ {
            "id":   '',
            "name": ''
        }, {
            "id":   'P',
            "name": 'Pass'
        }, {
            "id":   'F',
            "name": 'Fail'
        }, {
            "id":   'N',
            "name": 'N/A'
        } ];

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
            rec.pfCode = rec.pfCode.toUpperCase();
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
            let oldAmPfRecord = this.domain.currentAmPfRecord;
            let params = angular.copy(this.domain.currentAmPfRecord);
            let isNew = (params.amPfCodesPk ? false : true);
            let self = this;
            this.saveAmPfCode(params).then(data => {
                $log.info("saveAmPfCode result: ", data);
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PASS_OR_FAIL_CODE);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.setCurrentAmPf(data.amPfCodesRec, self.userData.businessUnit);

                    if (isNew) {
                        self.domain.amPfListGridData.push(self.domain.origAmPfRecord);
                        self.domain.currentRecordIndex = self.domain.amPfMapList.push(self.domain.origAmPfRecord) - 1;
                    } else {
                        let index = this.domain.amPfListGridData.findIndex(item => item.amPfCodesPk == data.amPfCodesRec.amPfCodesPk);
                        self.domain.amPfListGridData[index] = self.domain.origAmPfRecord;
                        self.domain.amPfMapList[index] = self.domain.origAmPfRecord;
                    }
                }
            });
        }
    }

    changeCancel() {
        this.domain.setCurrentAmPf(this.domain.origAmPfRecord, this.userData.businessUnit);
    }
}

export default AmPassFailCodeFormController;
