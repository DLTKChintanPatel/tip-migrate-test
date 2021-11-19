// LINT_TAG 990E81D8CB7EA9210B868D78D49CC03CA453E0704B7843BFC2D6EB212E1A3775
'use strict';
import $log from 'hlog';
import ncReportsController from '../ncReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProcessCodeFindForm } from '../../../../common/processCodeFindForm/processCodeFindForm.controller';
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { downloadFileFromServer } from '../../../../common/downloadFile/downloadFile.controller';

class ncWorkOrderSpecificRouterController extends ncReportsController {
    constructor(ncWorkOrderSpecificRouterService, dataService, $state, ncreportsdomain, $stateParams, $q, $scope, $timeout) {
        super('ncWorkOrderSpecificRouter', dataService, ncreportsdomain, ncWorkOrderSpecificRouterService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncreportsdomain;
        this.ncWorkOrderSpecificRouterService = ncWorkOrderSpecificRouterService;
        this.record = {};
        this.userData = this.dataService.getUser().getUserData();
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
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
        if (this.record.workOrder) {
            this.domain.downloadReportScope = this;
            angular.element('#downloadCommentsModel').modal('show');
        } else {
            this.scope.$emit("SET_WARNING_MESS", this.vari[0].ENTER_VALID_WORK_ORDER);
            angular.element('#warningMess').modal('show');
        }
    }

    downloadReport() {
        angular.element('#downloadCommentsModel').modal('hide');
        downloadFileFromServer('PUT', 'nc/ncWorkOrderSpecificRouter', this.prepParamsForReport());
    }

    // constructDownloadForm() {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'nc/ncWorkOrderSpecificRouter';
    //     var form = document.createElement("form");
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm(form);

    //     document.body.appendChild(form);

    //     return form;
    // }

    // addFieldsToDownloadForm(form) {
    //     let params = this.prepParamsForReport();

    //     Object.keys(params).forEach(function (key) {
    //         var value = params[key];

    //         var hiddenField = document.createElement("input");
    //         hiddenField.setAttribute("type", "hidden");
    //         hiddenField.setAttribute("name", key);
    //         hiddenField.setAttribute("value", value);

    //         form.appendChild(hiddenField);
    //     });
    // }

    prepParamsForReport() {
        if (this.record.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.record.workOrder);
        }
        
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.workOrder = this.record.workOrder ? this.record.workOrder : "";
        params.showSqlQuery = this.record.showSqlQuery;

        params.isReportTypePDF = this.domain.reportType.value == "PDF" ? true : false;
        return params;
    }

    resetFields() {
        this.record.workOrder = null;
        this.record.showSqlQuery = false;
        this.domain.reportType = { 'value': 'PDF', 'text': this.vari[0].PDF_FILE };
    }

    //Find Form Start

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