// LINT_TAG B617618DE411BA114B536C21F8818A58D6DAB88912FCDE5817E0A51B8F2C7FA0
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

    async isValidIpRecord() {
        if (this.isNullOrEmpty(this.sequenceNumber)) {
            this.showWarningAndFosucToSequenceNumberField("SEQUENCE_NUMBER_CANNOT_BE_BLANK");
            return false;
        }
        let params = {
            "sequenceNumber": this.sequenceNumber,
            "businessUnit":   this.userData.businessUnit
        };
        let ipRecord = await this.ipLotCertificationLetterService.getIpRecord(params).then(data => data.ipRecord);
        if (!ipRecord) {
            this.showWarningAndFosucToSequenceNumberField("SEQUENCE_NUMBER_NOT_FOUND");
            return false;
        } else if (ipRecord.inspStatus != "C") {
            this.showWarningAndFosucToSequenceNumberField("SEQUENCE_NUMBER_NEEDS_INSPECTION_STATUS_OF_COMPLETED");
            return false;
        }
        return true;
    }

    showWarningAndFosucToSequenceNumberField(warningMessage) {
        warningMessage = this.getVariMessage(warningMessage);
        this.messageDialogBoxService
            .show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
            .then(() => $("#sequenceNum").trigger("focus"));
    }

    async downloadReport() {
        let valid = await this.isValidIpRecord();
        if (valid) {
            let params = {
                "sequenceNumber": this.sequenceNumber,
                "businessUnit":   this.userData.businessUnit
            };
            downloadFileFromServer("PUT", "ip/getIpLotCertificationLetterReport", params);
        }
    }
}

export default IpLotCertificationLetterController;