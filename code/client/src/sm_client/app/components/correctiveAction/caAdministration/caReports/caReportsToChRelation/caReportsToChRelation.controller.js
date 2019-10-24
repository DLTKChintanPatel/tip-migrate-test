// LINT_TAG 1F39BA8E957CE450F5C592ACC6F9F3FE32A5DE39CE56A888ED9C6FA91078C156
'use strict';
import $log from 'hlog';
import caReportsController from '../caReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';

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
        var params = this.prepParamsForReport();
        this.dataService.printCaToCh(params).then(result => {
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

    prepParamsForReport () {
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.caNumber = this.record.caNumber ? this.record.caNumber : "";
        params.caLocation = this.record.locationCode ? this.record.locationCode : "";
        params.showSqlQuery = this.record.showSqlQuery;
        params.isReportTypePDF = this.domain.reportType.value == "PDF" ? true : false;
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
