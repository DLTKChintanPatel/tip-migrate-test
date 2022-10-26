// LINT_TAG 4E4CEC037971B8D71A16D8DF9C0A08E739CD141E7B4716D1D697103C8A98C734
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';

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
        /* Initial reportType for download form selector (*.xls or *.pdf) */
        this.domain.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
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
        if (data.length > 0) {
            this.record.loginId = data[0].loginId;
        }
    }

    triggerReport() {
        this.domain.downloadReportScope = this;
        angular.element('#downloadCommentsModel').modal('show');
    }

    downloadReport() {
        angular.element('#downloadCommentsModel').modal('hide');
        downloadFileFromServer('POST', 'gt/gtReprintReceipts', this.prepParamsForReport());
        this.domain.downloadReportScope = undefined;
    }

    prepParamsForReport() {
        let params = {
            "toolNum":         this.record.toolNum || "",
            "loginId":         this.record.loginId.toLowerCase() || "",
            "gtype":           this.record.gtype,
            "transaction":     this.record.transaction,
            "reportOption":    this.record.reportOption,
            "showSqlQuery":    this.record.showSqlQuery,
            "businessUnit":    this.userData.businessUnit,
            "isReportTypePDF": this.domain.reportType.value == "PDF"
        };
        return params;
    }
}

export default gtReprintReceiptsController;
