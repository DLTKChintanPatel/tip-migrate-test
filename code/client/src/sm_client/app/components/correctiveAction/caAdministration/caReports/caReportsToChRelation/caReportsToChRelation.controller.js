// LINT_TAG 3D0577F312769F7428F994C589B911AB90E67A3521276BF61E0025673A6EB559
'use strict';
import $log from 'hlog';
import caReportsController from '../caReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { downloadFileFromServer } from '../../../../common/downloadFile/downloadFile.controller';

class CaReportsToChRelationController extends caReportsController {
    constructor(CaReportsToChRelationService, dataService, $state, careportsdomain, $stateParams, $q, $scope, $timeout) {
        super('caReportsToChRelation', dataService, careportsdomain, CaReportsToChRelationService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = careportsdomain;
        this.CaReportsToChRelationService = CaReportsToChRelationService;

        $scope.$on('tip:logout', () => {
            $log.info("CaReportsToChRelationController tip:logout");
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
            "showSqlQuery": false
        };
        this.domain.reportType = { 'value': 'PDF', 'text': this.vari[0].PDF_FILE };
    }

    chooseDownloadReportType() {
        this.domain.downloadReportScope = this;
        angular.element('#downloadCommentsModel').modal('show');
    }

    downloadReport() {
        angular.element('#downloadCommentsModel').modal('hide');
        downloadFileFromServer('PUT', 'ca/caToChRelation', this.prepParamsForReport());
        this.domain.downloadReportScope = undefined;
    }

    prepParamsForReport () {
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.caNumber = this.record.caNumber ? this.record.caNumber : "";
        params.caLocation = this.record.caLocation ? this.record.caLocation : "";
        params.showSqlQuery = this.record.showSqlQuery;
        params.isReportTypePDF = this.domain.reportType.value == "PDF" ? true : false;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        return params;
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
}

export default CaReportsToChRelationController;
