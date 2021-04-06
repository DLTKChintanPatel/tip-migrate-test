// LINT_TAG E5084490E873AAD9D365ACAFA4778E64E28C9F72A492227E8432D5B72AD2C6D2
'use strict';
import $log from 'hlog';

import ComponentController from '../../../components.controller';
import { openReceiverFindForm } from '../../../common/receiverFindForm/receiverFindForm.controller';

class RiLotCertificationLetterController extends ComponentController {
    constructor(dataService, riLotCertificationLetterService, riLotCertificationLetterDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('rilotcertificationletter', dataService, $state, $q, $scope, riLotCertificationLetterDomain);

        this.dataService = dataService;
        this.riLotCertificationLetterService = riLotCertificationLetterService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$timeout = $timeout;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.findFormLoaded = {};
        this.clearFields();

        let self = this;

        $scope.$on('tip:logout', () => {
            $log.info("RiLotCertificationLetterController tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    async runReport() {
        let validReceiver = await this.isValidReceiverRecord();
        if (validReceiver) {
            this.getRiLotCertificationLetterReport();
        }
    }

    async isValidReceiverRecord() {
        let isValid = false;
        let warnMessage;
        if (this.isNullOrEmpty(this.lotCertLetterReportParam.receiverNumber)) {
            warnMessage = this.getVariMessage("RECEIVER_NUMBER_CANNOT_BE_BLANK");
        } else {
            let inspStatus = await this.isInspectionStatusCompleted();
            isValid = inspStatus.isCompleted;
            warnMessage = inspStatus.warnMessage;
        }
        if (!isValid) {
            this.messageDialogBoxService
                .show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => this.setFocus('receiverNum'));
        }
        return isValid;
    }

    async isInspectionStatusCompleted() {
        let isCompleted = false;
        let warnMessage;
        let params = {
            "receiverNumber": this.lotCertLetterReportParam.receiverNumber,
            "businessUnit":   this.userData.businessUnit
        };
        let data = await this.riLotCertificationLetterService.getRiRecord(params);
        if (data.message || this.isNullOrUndefined(data.riRecord)) {
            warnMessage = this.isNullOrUndefined(data.riRecord) ? this.getVariMessage("RECEIVER_NUMBER_NOT_FOUND") : this.getVariMessage(data.message);
        } else {
            isCompleted = data.riRecord.inspStatus == 'C';
            warnMessage = data.riRecord.inspStatus != 'C' ? this.getVariMessage("RECEIVER_NUMBER_NEEDS_INSPECTION_STATUS_OF_COMPLETED") : null;
        }
        return {
            "isCompleted": isCompleted,
            "warnMessage": warnMessage
        };
    }

    getRiLotCertificationLetterReport() {
        this.dataService.getRiLotCertificationLetterReport(this.lotCertLetterReportParam).then( result => {
            let message = result.headers('Warning');
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let contentDispositionHeader = result.headers('Content-Disposition');
                let fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
                let file = new Blob([ result.data ], { "type": 'octet/stream' });
                let dllink = document.createElement('a');
                dllink.href = window.URL.createObjectURL(file);
                dllink.setAttribute("download", fileName);
                document.body.appendChild(dllink);
                dllink.click();
                document.body.removeChild(dllink);
            }
        });
    }

    clearFields() {
        this.lotCertLetterReportParam = {};
        this.lotCertLetterReportParam.businessUnit = this.userData.businessUnit;
    }

    openReceiverFindForm() {
        this.findFormLoaded.receiver = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element( '#receiverQuery' ).modal( 'show' );
            openReceiverFindForm( this );
        }, 0);
    }

    receiverFindFormGridClickOK(selectedRow) {
        angular.element( '#receiverQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow.receiverNum) {
            this.lotCertLetterReportParam.receiverNumber = selectedRow.receiverNum;
        }
    }

    setFocus(id) {
        this.$timeout(()=>{
            // $('#' + id).focus();
            $("#" + id).trigger('focus');
        }, 100);
    }
}

export default RiLotCertificationLetterController;