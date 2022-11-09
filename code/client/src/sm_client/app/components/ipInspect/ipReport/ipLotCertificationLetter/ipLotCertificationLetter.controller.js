// LINT_TAG 5A6D8464E58DF7DAF3CCFF9D6A28842FEAF69C1761BA932796A1483A83E85219
'use strict';
import ComponentController from '../../../components.controller';
import { downloadFileFromServer } from '../../../common/downloadFile/downloadFile.controller';
import lodash from 'lodash';

class IpLotCertificationLetterController extends ComponentController {
    constructor(dataService, ipLotCertificationLetterService, ipLotCertificationLetterDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('iplotcertificationletter', dataService, $state, $q, $scope, ipLotCertificationLetterDomain);

        this.dataService = dataService;
        this.ipLotCertificationLetterService = ipLotCertificationLetterService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$timeout = $timeout;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        let self = this;

        $scope.$on("UPDATE_LANG", () => {
            self.vari = self.dataService.returnLanguage();
        });
    }

    isValidIpRecord() {
        if (this.isNullOrEmpty(this.sequenceNumber)) {
            this.showWarningAndFosucToSequenceNumberField("SEQUENCE_NUMBER_CANNOT_BE_BLANK");
            return;
        }
        let params = {
            "sequenceNumber": this.sequenceNumber,
            "businessUnit":   this.userData.businessUnit
        };
        this.ipLotCertificationLetterService.getIpRecord(params).then(data => {
            if (!data.ipRecord) {
                this.showWarningAndFosucToSequenceNumberField("SEQUENCE_NUMBER_NOT_FOUND");
            } else if (data.ipRecord.inspStatus != "C") {
                this.showWarningAndFosucToSequenceNumberField("SEQUENCE_NUMBER_NEEDS_INSPECTION_STATUS_OF_COMPLETED");
            } else {
                this.downloadReport();
            }
        });
    }

    showWarningAndFosucToSequenceNumberField(warningMessage) {
        warningMessage = this.getVariMessage(warningMessage);
        this.messageDialogBoxService
            .show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
            .then(() => $("#sequenceNum").trigger("focus"));
    }

    downloadReport() {
        let params = {
            "sequenceNumber": this.sequenceNumber,
            "businessUnit":   this.userData.businessUnit
        };
        downloadFileFromServer("PUT", "ip/getIpLotCertificationLetterReport", params);
    }
}

export default IpLotCertificationLetterController;