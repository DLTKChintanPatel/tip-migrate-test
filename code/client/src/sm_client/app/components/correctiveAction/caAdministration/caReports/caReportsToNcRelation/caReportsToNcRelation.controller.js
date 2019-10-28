// LINT_TAG 750F26C57298FC4FA0EF8628885AD713079E2A2535644EE3C282E75731A8611E
'use strict';
import $log from 'hlog';
import caReportsController from '../caReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';

class CaReportsToNcRelationController extends caReportsController {
    constructor(CaReportsToNcRelationService, dataService, $state, careportsdomain, $stateParams, $q, $scope, $timeout) {
        super('caReportsToNcRelation', dataService, careportsdomain, CaReportsToNcRelationService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = careportsdomain;
        this.CaReportsToNcRelationService = CaReportsToNcRelationService;

        $scope.$on('tip:logout', () => {
            $log.info("CaReportsToNcRelationController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.record = {};
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');

        this.clearReport();
    }

    clearReport() {
        this.record = {
            "caNumber":     "",
            "caLocation":   "",
            "caPartNumber": "",
            "showSqlQuery": false,
        };
        this.domain.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
    }

    prepParamsForReport() {
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.caNumber = this.record.caNumber ? this.record.caNumber : "";
        params.caLocation = this.record.caLocation ? this.record.caLocation : "";
        params.caPartNumber = this.record.caPartNumber ? this.record.caPartNumber : "";
        params.showSqlQuery = this.record.showSqlQuery;
        params.isReportTypePDF = this.domain.reportType.value == "PDF";
        return params;
    }

    triggerReport () {
        this.domain.downloadReportScope = this;
        angular.element('#downloadCommentsModel').modal('show');
    }

    downloadReport() {
        let params = this.prepParamsForReport();
        this.dataService.printCaToNc(params).then( result => {
            var contentDispositionHeader = result.headers('Content-Disposition');
            var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
            var file = new Blob([ result.data ], { "type": 'octet/stream' });
            let dllink = document.createElement('a');
            dllink.href = window.URL.createObjectURL(file);
            dllink.setAttribute("download", fileName);
            document.body.appendChild(dllink);
            dllink.click();
            document.body.removeChild(dllink);
            this.domain.downloadReportScope = undefined;
            angular.element('#downloadCommentsModel').modal('hide');
        });
    }

    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "CA";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        if (data && data[0] && data[0].locateCode) {
            this.record.caLocation = data[0].locateCode;
        }
    }

    openPartNumberFindForm() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(rowData) {
        angular.element('#partNumberQuery').modal('hide');
        if (rowData && rowData[0] && rowData[0].partNumber) {
            this.record.caPartNumber = rowData[0].partNumber;
        }
    }
}

export default CaReportsToNcRelationController;
