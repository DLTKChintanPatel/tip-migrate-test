// LINT_TAG CDD96DCCD3C963E47A10D82E4A9BABD7DDF776B1D278ED9088735939379DE5D2
'use strict';
import $log from 'hlog';
import caReportsController from '../caReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { downloadFileFromServer } from '../../../../common/downloadFile/downloadFile.controller';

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
        if (this.record.caPartNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.caPartNumber);
        }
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
        angular.element('#downloadCommentsModel').modal('hide');
        downloadFileFromServer('PUT', 'ca/CAtoNCRelation', this.prepParamsForReport());
        this.domain.downloadReportScope = undefined;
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
