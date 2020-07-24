// LINT_TAG D23977E1CA7A30F4E05F32394EDAAEB244C529AEFE9CA2DEEC5985E99BE47D05
'use strict';
import $log from 'hlog';
import chReportsController from '../chReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';

class chToCaRelationController extends chReportsController {
    constructor(chToCaRelationService, dataService, $state, chreportsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('chToCaRelation', dataService, chreportsdomain, chToCaRelationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.chToCaRelationService = chToCaRelationService;

        this.activate();
    }

    activate() {
        this.chNumberMRUValues = this.dataService.getMRUList('chNumberMRU');
        this.setupReport();
    }

    setupReport() {
        this.chNumber = null;
        this.location = null;
    }

    triggerReport() {
        this.updateMRUs();
        this.doReportDownload();
    }

    validateChNumber() {
        let params = {};
        params.chnumber = this.chNumber;
        params.businessUnit = this.userData.businessUnit;
        this.chToCaRelationService.checkChIdentification(params).then( data => {
            $log.info("validateChNumber data: ", data);
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (!data.success) {
                    let warn = this.vari[0].CH_NUMBER_NOT_VALID;
                    warn = warn.replace("%1%", this.chNumber);
                    this.messageDialogBoxService.show(warn, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.chNumber = null;
                }
            }
        });
    }

    doReportDownload() {
        let params = {};
        params.chnumber = this.chNumber;
        params.businessUnit = this.userData.businessUnit;
        params.location = this.location;
        params.showSql = this.showSql;
        this.dataService.getChToCaRelationReport(params).then( result => {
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

    findLocation() {
        angular.element('#locationQuery').modal('show');
        openLocationFindForm(this, { "moduleType": "CH" }, false);
    }

    locationFindFormGridClickOK(rows) {
        angular.element('#locationQuery').modal('hide');
        if (rows && rows.length) {
            this.location = rows[0].locateCode;
        }
    }
}

export default chToCaRelationController;
