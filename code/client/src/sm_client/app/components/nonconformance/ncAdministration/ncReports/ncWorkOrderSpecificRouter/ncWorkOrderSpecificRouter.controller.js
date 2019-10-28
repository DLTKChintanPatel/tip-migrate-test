// LINT_TAG EBCAC1451F4A2574996FC83CCCF750E1F8A7B6EB4C42702E3B7D35300EE3158F
'use strict';
import $log from 'hlog';
import ncReportsController from '../ncReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProcessCodeFindForm } from '../../../../common/processCodeFindForm/processCodeFindForm.controller';
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';

class ncWorkOrderSpecificRouterController extends ncReportsController {
    constructor(ncWorkOrderSpecificRouterService, dataService, $state, ncreportsdomain, $stateParams, $q, $scope, $timeout) {
        super('ncWorkOrderSpecificRouter', dataService, ncreportsdomain, ncWorkOrderSpecificRouterService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncreportsdomain;
        this.ncWorkOrderSpecificRouterService = ncWorkOrderSpecificRouterService;
        this.record = {};
        this.userData = this.dataService.getUser().getUserData();

        this.activate();
        this.resetFields();
        let self = this;
        $scope.$on('tip:logout', () => {
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    activate() {
        super.activate();
    }

    chooseDownloadReportType() {
        this.domain.downloadReportScope = this;
        angular.element('#downloadCommentsModel').modal('show');
    }

    downloadReport() {
        var params = this.prepParamsForReport();
        this.dataService.printNcWorkOrderSpecificRouter(params).then(result => {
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

    constructDownloadForm() {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'nc/ncWorkOrderSpecificRouter';
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);

        return form;
    }

    addFieldsToDownloadForm(form) {
        let params = this.prepParamsForReport();

        Object.keys(params).forEach(function (key) {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });
    }

    prepParamsForReport() {
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.workOrder = this.record.workOrder ? this.record.workOrder : "";
        params.showSqlQuery = this.record.showSqlQuery;
        params.isReportTypePDF = this.reportType.value == "PDF" ? true : false;
        return params;
    }

    resetFields() {
        this.record.workOrder = null;
        this.record.showSqlQuery = false;
        this.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
    }

    //Find Form Start

    openProcessCodeFindForm() {
        angular.element('#processCodeQuery').modal('show');
        openProcessCodeFindForm(this);
    }

    processCodeFindFormGridClickOK(selectedRow) {
        angular.element('#processCodeQuery').modal('hide');
        this.record.processCode = selectedRow[0].processCode;
    }
    openWorkOrderFindForm() {
        angular.element('#workOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind(selectedRow) {
        angular.element('#workOrderFind').modal('hide');
        this.record.workOrder = selectedRow.workOrder;
    }
    //Find Form End
}

export default ncWorkOrderSpecificRouterController;