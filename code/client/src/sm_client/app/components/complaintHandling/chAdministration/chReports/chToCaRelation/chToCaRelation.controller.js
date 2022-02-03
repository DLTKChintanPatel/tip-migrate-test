// LINT_TAG 13DFF406B18AB511C58A7E96DF81AE59D9D146C263D27CFE48DB39EE10455BF4
'use strict';
import $log from 'hlog';
import chReportsController from '../chReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { downloadFileFromServer } from '../../../../common/downloadFile/downloadFile.controller';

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
            return this.chToCaRelationService.checkChIdentification(params).then( data => {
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
        downloadFileFromServer('PUT', 'ch/getCaRelationReport', params);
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
