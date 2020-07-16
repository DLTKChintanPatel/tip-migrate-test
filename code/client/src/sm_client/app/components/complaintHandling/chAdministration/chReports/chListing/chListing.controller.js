// LINT_TAG 81565C242856FBAE4BEF69F307E202F2D9E7D34E41B73EBC2BD43CFD51A89D2B
'use strict';
import $log from 'hlog';
import chReportsController from '../chReports.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';

class chListingController extends chReportsController {
    constructor(chListingService, dataService, $state, chreportsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('chListing', dataService, chreportsdomain, chListingService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.chListingService = chListingService;

        this.activate();
    }

    activate() {
        this.chNumberMRUValues = this.dataService.getMRUList('chNumberMRU');

        this.setupReport();
    }

    getChTypes() {
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.allowQueryLbu = this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint;
        this.chListingService.getAllChTypes(params).then( data => {
            $log.info("getChTypes result: ", data);
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.chTypeListAll = data.chTypeList;
                this.chTypeListActive = [];
                this.chTypeListAll.forEach( item => {
                    if (item.RStatus == 'A') {
                        this.chTypeListActive.push(item);
                    }
                });
            }
        });
    }

    setupReport() {
        this.chNumber = null;
        this.includeGraphic = true;
        this.showName = true;
        this.showChNumberRed = false;
        this.requestedBy = this.userData.loginId;
    }

    triggerReport() {
        let res = this.validate();
        if (res.success) {
            this.updateMRUs();
            this.performDownloadReport();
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
        params.chNumber = this.chNumber;
        params.businessUnit = this.userData.businessUnit;
        this.chListingService.checkChIdentification(params).then( data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (!data.success) {
                    this.chNumber = null;
                    this.showChNumberRed = true;
                    this.messageDialogBoxService.show("CH_NUMBER_NOT_VALID", this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.showChNumberRead = false;
                }
            }
        });
    }

    doReportDownload() {
        let params = {};
        params.chNumber = this.chNumber;
        params.businessUnit = this.userData.businessUnit;
        params.includeGraphic = this.includeGraphic;
        params.requestedBy = this.requestedBy;
        params.showName = this.showName;
        this.dataService.getChListingReport(params).then( result => {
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
            this.requestedBy = row[0].loginId;
        }
    }
}

export default chListingController;
