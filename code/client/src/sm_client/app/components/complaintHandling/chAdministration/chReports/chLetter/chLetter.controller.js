// LINT_TAG F240F84EE7B062CDCBF8B444E74F62FC4B7B9F4577424CFB2B93F879C2E0F12E
'use strict';
import $log from 'hlog';
import chReportsController from '../chReports.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';

class chLetterController extends chReportsController {
    constructor(chLetterService, dataService, $state, chreportsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('chLetter', dataService, chreportsdomain, chLetterService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.chLetterService = chLetterService;

        this.activate();
    }

    activate() {
        this.chNumberMRUValues = this.dataService.getMRUList('chNumberMRU');

        let params = {};
        params.businessUnit = this.userData.businessUnit;
        this.chLetterService.getChLetterTypeList(params).then( data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.chLetterTypeList && data.chLetterTypeList.length > 0) {
                    this.letterTypes = data.chLetterTypeList;
                    this.letterTypes.unshift({ "chLetterType": " " });
                } else {
                    this.letterTypes = [];
                }
            }
        });

        this.setupReport();
    }

    clickShowName() {
        if (this.showName) {
            this.requestedBy = this.userData.loginId;
        } else {
            this.requestedBy = "";
        }
    }

    setupReport() {
        this.chLetterType = null;
        this.chNumber = null;
        this.includeGraphic = true;
        this.showName = false;
        this.showChNumberRed = false;
        this.requestedBy = "";
    }

    triggerReport() {
        let res = this.validate();
        if (res.success) {
            this.updateMRUs();
            this.doReportDownload();
        } else {
            let warningMessage = res.messages.join("\n");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    validate() {
        let result = {};
        result.success = true;
        result.messages = [];
        if (!this.chNumber) {
            result.success = false;
            this.showChNumberRed = true;
            let warn = this.vari[0].CH_NUMBER_NOT_VALID;
            warn = warn.replace("%1%", this.chNumber);
            result.messages.push(warn);
        }
        if (this.showName && !this.requestedBy) {
            result.success = false;
            let warn = this.vari[0].VARIABLE_IS_NOT_VALID;
            let rep = this.vari[0].REQUESTED_BY_NAME;
            warn = warn.replace("%1%", rep);
            result.messages.push(warn);
        }
        return result;
    }

    validateChNumber() {
        let params = {};
        params.chnumber = this.chNumber;
        params.businessUnit = this.userData.businessUnit;
        this.chLetterService.checkChIdentification(params).then( data => {
            $log.info("validateChNumber data: ", data);
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (!data.success) {
                    this.showChNumberRed = true;
                    let warn = this.vari[0].CH_NUMBER_NOT_VALID;
                    warn = warn.replace("%1%", this.chNumber);
                    this.messageDialogBoxService.show(warn, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.chNumber = null;
                } else {
                    this.showChNumberRead = false;
                }
            }
        });
    }

    doReportDownload() {
        let params = {};
        params.chnumber = this.chNumber;
        params.businessUnit = this.userData.businessUnit;
        params.letterType = this.letterType.chLetterType;
        params.letterBusinessUnit = this.letterType.businessUnit;
        params.includeGraphic = this.includeGraphic;
        params.requestedBy = this.requestedBy;
        params.showName = this.showName;
        this.dataService.getChLetterReport(params).then( result => {
            var contentDispositionHeader = result.headers('Content-Disposition');
            var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
            var file = new Blob([ result.data ], { "type": 'octet/stream' });
            let dllink = document.createElement('a');
            dllink.href = window.URL.createObjectURL(file);
            dllink.setAttribute("download", fileName);
            document.body.appendChild(dllink);
            dllink.click();
            document.body.removeChild(dllink);
        });
    }

    updateMRUs () {
        if (this.chNumber) {
            this.dataService.addMRUEntry('chNumberMRU', this.chNumber);
        }
    }

    findLogin() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false, null);
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (rows && rows.length) {
            this.requestedBy = rows[0].loginId;
        }
    }
}

export default chLetterController;
