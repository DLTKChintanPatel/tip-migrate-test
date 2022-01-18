// LINT_TAG 74524CB8C6292B14A744D5945F4AA5C351CCADADAB13381604C409CFEA538361
'use strict';
import $log from 'hlog';
import chReportsController from '../chReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { downloadFileFromServer } from '../../../../common/downloadFile/downloadFile.controller';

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
        this.location = null;
        this.showSql = false;
    }

    triggerReport() {
        this.validateChNumber()
            .then(pass => {
                if (pass) {
                    this.updateMRUs();
                    this.doReportDownload();
                }
            });
    }

    validateChNumber() {
        if (this.chNumber) {
            let params = {};
            params.chnumber = this.chNumber;
            params.businessUnit = this.userData.businessUnit;
            return this.chToNcRelationService.checkChIdentification(params).then( data => {
                $log.info("validateChNumber data: ", data);
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    if (!data.success) {
                        let warn = this.vari[0].CH_NUMBER_NOT_VALID;
                        warn = warn.replace("%1%", this.chNumber);
                        this.messageDialogBoxService.show(warn, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.chNumber = null;
                        return false;
                    }
                    return true;
                }
            });
        }
        return Promise.resolve(true);
    }

    doReportDownload() {
        let params = {};
        params.chnumber = this.chNumber;
        params.businessUnit = this.userData.businessUnit;
        params.location = this.location;
        params.showSql = this.showSql;
        downloadFileFromServer('PUT', 'ch/getNcRelationReport', params);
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

export default chToNcRelationController;
