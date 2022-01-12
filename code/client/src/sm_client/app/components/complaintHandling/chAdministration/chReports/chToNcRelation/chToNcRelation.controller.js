// LINT_TAG D5CB2F9C340CC9FDD2394452FBBD8B86AFFD657F7BF8550D984975E09861E03F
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
        this.updateMRUs();
        this.doReportDownload();
    }

    validateChNumber() {
        let params = {};
        params.chnumber = this.chNumber;
        params.businessUnit = this.userData.businessUnit;
        this.chToNcRelationService.checkChIdentification(params).then( data => {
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
