// LINT_TAG 2FE159EADCEAC40CC7D57946B525E4EFCD30E9C301D89AF0C0DE99162B89C6C0
'use strict';
import $log from 'hlog';
import chReportsController from '../chReports.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';

class chToNcRelationController extends chReportsController {
    constructor(chToNcRelationService, dataService, $state, chreportsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('chToNcRelation', dataService, chreportsdomain, chToNcRelationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.chToNcRelationService = chToNcRelationService;

        this.activate();
    }

    activate() {
        this.chNumberMRUValues = this.dataService.getMRUList('chNumberMRU');

        this.setupReport();
    }

    setupReport() {
        this.chNumber = null;
        this.includeGraphic = true;
        this.showName = true;
        this.showChNumberRed = false;
        this.requestedBy = this.userData.loginId;
    }

    triggerReport() {
        if (this.validate()) {
            this.updateMRUs();
            this.performDownloadReport();
        }
    }

    validate() {
        if (!chNumber) {
            this.showChNumberRed = true;
            return false;
        }
        if (this.showName && !this.requestedBy) {
            return false;
        }
    }

    validateChNumber() {
        let params = {};
        params.chNumber = this.chNumber;
        params.businessUnit = this.userData.businessUnit;
        this.chToNcRelationService.checkChIdentification(params).then( data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (!data.success) {
                    this.chNumber = null;

                    $( '#chNumber').focus();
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
        this.dataService.getChToNcRelationReport(params).then( result => {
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

export default chToNcRelationController;
