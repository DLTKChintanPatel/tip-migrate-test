// LINT_TAG E28906F2A65BA98104084920431E2E6EA37496CE0755F382C2BEB207960C335
'use strict';
import $log from 'hlog';
var parentScope = {};
var emailParams = {};
var controller = {};
import Enums from "../enums";

class EmailReportController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService, messageDialogBoxService) {
        this.name = 'emailReport';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.scope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.emailData = {};
        controller = this;
        $('#emailReport').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#emailReport').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#emailReport').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#emailReport').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.enums = new Enums();
    }

    initialize(emailData) {
        this.emailData = emailData ? emailData : {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    emailReportSendFunction() {
        if (this.validateInfo()) {
            let params = this.prepParamsForReport();
            this.dataService.emailReport(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                if (data.data) {
                    return data.data;
                }
            });
        }
    }

    validateEmails(string) {
        var regex = /^([\w-.]+@([\w-]+\.)+[\w-]{2,4})?$/;
        var result = string.replace(/\s/g, "").split(/,|;/);
        for (var i = 0;i < result.length;i++) {
            if (!regex.test(result[i])) {
                return false;
            }
        }
        return true;
    }

    validateInfo() {
        if (this.emailData.emailTo == null || this.emailData.emailTo == undefined || this.emailData.emailTo == "" || !this.validateEmails(this.emailData.emailTo)) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_VALID_EMAIL_STRING, self.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        if (this.emailData.emailCc != null && this.emailData.emailCc != undefined && this.emailData.emailCc != "" && !this.validateEmails(this.emailData.emailCc)) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_VALID_EMAIL_STRING, self.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }

    prepParamsForReport() {
        let params = {
            "emailTo":      this.emailData.emailTo,
            "emailCc":      this.emailData.emailCc,
            "emailSubject": this.emailData.emailSubject,
            "emailBody":    this.emailData.bodyHeader ? this.appendBodyHeader() : this.emailData.emailBody,
            "businessUnit": this.userData.businessUnit,
            "emailFrom":    this.emailData.emailFrom ? this.emailData.emailFrom : null

        };
        params.emailClass = emailClass;
        if (emailClass == "AmProcessReportDTO") {
            params.amProcessReport = emailParams;
        }
        if (emailClass == "CaReportRequestDTO") {
            params.caReportRequestDTO = emailParams;
        }
        if (emailClass == "GtProcessReportRequestDTO") {
            params.gtProcessReportRequestDTO = emailParams;
        }
        if (emailClass == "IpReportRequestDTO") {
            params.ipReportRequestDTO = emailParams;
        }
        if (emailClass == "NcReportRequestDTO") {
            params.ncReportRequestDTO = emailParams;
        }
        if (emailClass == "ReceivingInspectionRecordRequestDTO") {
            params.receivingInspectionRecordRequestDTO = emailParams;
        }
        return params;
    }

    emailReportCancelFunction() {
        this.clearFields();
        angular.element('#emailReport').modal('hide');
    }

    clearFields() {
        this.emailData = {};
        emailForm = {};
    }

    //report option
    downloadReportSelect() {
        angular.element('#emailReportOption').modal('hide');
        parentScope.reportSelectChoice('download');
    }

    emailReportSelect() {
        angular.element('#emailReportOption').modal('hide');
        parentScope.reportSelectChoice('email');
    }

    cancelReportSelect() {
        angular.element('#emailReportOption').modal('hide');
    }

    appendBodyHeader() {
        return this.emailData.bodyHeader + "\n\n" + this.emailData.emailBody;
    }
}

export function openEmailReport(pageScope, params, eClass, emailData) {
    angular.element('#emailReport').modal('show');
    parentScope = pageScope;
    if (params) {
        emailParams = params;
    } else {
        emailParams = {};
    }
    if (eClass) {
        emailClass = eClass;
    } else {
        emailClass = null;
        angular.element('#emailReport').modal('hide');
    }
    controller.initialize(emailData);
}

export function openReportOption(pageScope) {
    angular.element('#emailReportOption').modal('show');
    parentScope = pageScope;
}

export default EmailReportController;