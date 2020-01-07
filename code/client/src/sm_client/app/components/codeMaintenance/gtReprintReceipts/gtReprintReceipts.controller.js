// LINT_TAG F12454B00A12D0F1651B9FAF468AB2343CDBE4767E1D6302EF1F2BC54C583283
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';

class gtReprintReceiptsController extends CodeMaintenanceController {
    constructor(gtReprintReceiptsService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('gtReprintReceipts', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = codemaintenancedomain;
        this.gtReprintReceiptsService = gtReprintReceiptsService;
        this.record = {};
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.activate();
    }

    activate() {
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.transaction = "E";
            this.record.reportOption = "G";
            this.record.showSqlQuery = false;
            this.record.loginId = "";
            this.record.toolNum = "";
        }
    }

    // resetFields() {
    //     this.activate();
    // }

    openAssetNumberFindForm() {
        angular.element('#assetNumberQuery').modal('show');
        openAssetNumberFindForm(this);
    }

    assetNumberFindFormGridClickOK(rows) {
        if (rows.length > 0) {
            this.record.toolNum = rows[0].toolNum;
        }
        angular.element('#assetNumberQuery').modal('hide');
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        this.record.loginId = data[0].loginId;
    }

    downloadReport() {
        let form = this.constructDownloadForm();
        form.submit();
        document.body.removeChild(form);
        return;
    }

    constructDownloadForm() {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'gt/gtReprintReceipts';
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
        Object.keys(params).forEach(function(key) {
            var value = params[key];
            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);
            form.appendChild(hiddenField);
        } );
    }

    prepParamsForReport() {
        let params = {
            "toolNum":      this.record.toolNum || "",
            "loginId":      this.record.loginId || "",
            "gtype":        this.record.gtype,
            "transaction":  this.record.transaction,
            "reportOption": this.record.reportOption,
            "showSqlQuery": this.record.showSqlQuery,
            "businessUnit": this.userData.businessUnit
        };
        return params;
    }
}

export default gtReprintReceiptsController;
