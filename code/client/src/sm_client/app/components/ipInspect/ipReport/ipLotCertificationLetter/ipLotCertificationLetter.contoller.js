// LINT_TAG BAE4DDC27BBFBDB11964FFEC92419D0FC9D14050D19DBD0764F06C81813F60FE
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

    downloadReport() {
        if (this.isValidIpRecord()) {
            let params = {
                "sequenceNumber": this.sequenceNumber,
                "businessUnit":   this.userData.businessUnit
            };
            downloadFileFromServer("PUT", "ip/getIpLotCertificationLetterReport", params);
        }
    }

    isValidIpRecord() {
        if (!lodash.size(this.sequenceNumber)) {
            this.showWarningAndFosucToSequenceNumberField("SEQUENCE_NUMBER_CANNOT_BE_BLANK");
            return false;
        }
        let params = {
            "sequenceNumber": this.sequenceNumber,
            "businessUnit":   this.userData.businessUnit
        };
        this.ipLotCertificationLetterService.getIpRecord(params).then(data => {
            if (!data.ipRecord) {
                this.showWarningAndFosucToSequenceNumberField("SEQUENCE_NUMBER_NOT_FOUND");
                return false;
            } else if (data.ipRecord.inspStatus != "C") {
                this.showWarningAndFosucToSequenceNumberField("SEQUENCE_NUMBER_NEEDS_INSPECTION_STATUS_OF_COMPLETED");
                return false;
            }
            return true;
        });
    }

    showWarningAndFosucToSequenceNumberField(warningMessage) {
        warningMessage = this.getVariMessage(warningMessage);
        this.messageDialogBoxService
            .show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
            .then(() => $("#sequenceNum").trigger("focus"));
    }
}

export default IpLotCertificationLetterController;