// LINT_TAG AE745C996562F8D5A360CCD7E2E2EB67D087F1B892C4C5D9E60DFD77376F66A3
'use strict';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openToolTypeFindForm } from '../../common/toolTypeFindForm/toolTypeFindForm.controller';
import { openStockRoomLocFindForm } from '../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
import { openStockRoomFindForm } from '../../common/stockRoomFindForm/stockRoomFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';

class gtOverdueAssetsController extends CodeMaintenanceController {
    constructor(gtOverdueAssetsService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('gtOverdueAssets', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = codemaintenancedomain;
        this.gtOverdueAssetsService = gtOverdueAssetsService;
        this.record = {};
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        /* Initial reportType for download form selector (*.xls or *.pdf) */
        this.domain.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
        // this.screenIsViewOnly = !this.userData.gtData.gtAccessMap.GTfrmGtOverdueToolsRpt245.accessType || this.userData.gtData.gtAccessMap.GTfrmGtOverdueToolsRpt245.accessType != 'E';
        this.activate();
    }

    activate() {
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
            this.record.transactionBy = "E";
            this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
            // this.record.dateCreatedTo = new Date();
            // let toDate = new Date();
            // toDate.setDate(toDate.getDate() - 30);
            // this.record.dateCreatedFrom = toDate;
        }
    }

    validateDates(a, b) {
        const _MS_PER_DAY = 1000 * 60 * 60 * 24;
        const utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
        const utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());

        return Math.floor((utc2 - utc1) / _MS_PER_DAY);
    }

    triggerReport() {
        if ((this.record.dateCreatedFrom != null && this.record.dateCreatedTo == null) || (this.record.dateCreatedFrom == null && this.record.dateCreatedTo != null)) {
            this.scope.$emit("SET_WARNING_MESS", "Enter valid date range");
            angular.element('#warningMess').modal('show');
        } else {
            let days = 0;
            if (this.record.dateCreatedFrom != null && this.record.dateCreatedTo != null) {
                days = this.validateDates(this.record.dateCreatedFrom, this.record.dateCreatedTo);
            } else if ((this.record.dateCreatedTo && !this.record.dateCreatedFrom) ||
                      (!this.record.dateCreatedTo && this.record.dateCreatedFrom)) {
                days = -1;
            }
            if (days >= 0) {
                this.domain.downloadReportScope = this;
                angular.element('#downloadCommentsModel').modal('show');
            } else {
                this.scope.$emit("SET_WARNING_MESS", "Enter valid date range");
                angular.element('#warningMess').modal('show');
            }
        }
    }

    downloadReport() {
        angular.element('#downloadCommentsModel').modal('hide');
        downloadFileFromServer('PUT', 'gt/generateOverdueAssetsReport', this.prepParamsForReport());
        this.domain.downloadReportScope = undefined;
    }

    prepParamsForReport() {
        if (this.record.supplier) {
            this.dataService.addMRUEntry('supplierMRU', this.record.supplier);
        }
        let params = {
            "dateCreatedFrom":   this.record.dateCreatedFrom,
            "dateCreatedTo":     this.record.dateCreatedTo,
            "locationCode":      this.record.locationCode ? this.record.locationCode : "",
            "employee":          this.record.employee ? this.record.employee.toLowerCase() : "",
            "supplier":          this.record.supplier ? this.record.supplier : "",
            "assetType":         this.record.gtype ? this.record.gtype : "",
            "stockRoomLocation": this.record.stockRoomlocation ? this.record.stockRoomlocation : "",
            "stockRoom":         this.record.stockRoom ? this.record.stockRoom : "",
            "transactionBy":     this.record.transactionBy,
            "showSqlQuery":      this.record.showSqlQuery,
            "businessUnit":      this.userData.businessUnit,
            "isReportTypePDF":   this.domain.reportType.value == "PDF"
        };

        return params;
    }

    openSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(selectedRow) {
        angular.element('#supplierQuery').modal('hide');
        if (!this.screenIsViewOnly) {
            this.record.supplier = selectedRow.supplierNumber;
        }
    }

    openLocationCodeFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "GT";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        if (!this.screenIsViewOnly) {
            this.record.locationCode = data[0].locateCode;
        }
    }

    openEmployeeFindForm() {
        this.loginIdFind = "Employee";
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        if (!this.screenIsViewOnly) {
            this.record.employee = data[0].loginId;
        }
    }

    openAssetTypeFindForm() {
        angular.element('#toolTypeFindFormQuery').modal('show');
        openToolTypeFindForm(this, false, true);
    }

    toolTypeFindFormGridClickOK(row) {
        angular.element('#toolTypeFindFormQuery').modal('hide');
        if (row.length > 0 && !this.screenIsViewOnly) {
            this.record.gtype = row[0].gtype;
        }
    }

    openStockRoomLocationFindForm() {
        angular.element('#stockRoomFamilyQuery').modal('show');
        openStockRoomLocFindForm(this);
    }

    stockRoomLocFindFormGridClickOK(rows) {
        if (rows.length > 0 && !this.screenIsViewOnly) {
            this.record.stockRoomlocation = rows[0].location;
        }
        angular.element('#stockRoomFamilyQuery').modal('hide');
    }

    openStockRoomForm() {
        angular.element('#stockRoomFindFormQuery').modal('show');
        openStockRoomFindForm(this, false, true);
    }

    stockRoomFindFormGridClickOK(row) {
        angular.element('#stockRoomFindFormQuery').modal('hide');
        if (row.length > 0 && !this.screenIsViewOnly) {
            this.record.stockRoom = row[0].stockRoom;
        }
    }

    changeReportOption(value) {
        if (value == true) {
            this.record.supplier = "";
            this.record.siteCode = "";
            this.siteCodeList = [];
        }
    }
}

export default gtOverdueAssetsController;
