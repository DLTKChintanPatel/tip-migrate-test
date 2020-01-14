// LINT_TAG 4DC4BA44E4C58E7979DCEC00565413598AE1E8ACF96BEDBD97D060EAB1025A45
'use strict';
import { openAssetCategoryFindForm } from '../../common/assetCategoryFindForm/assetCategoryFindForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openAssetStatusFindForm } from '../../common/assetStatusFindForm/assetStatusFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openStockRoomFindForm } from '../../common/stockRoomFindForm/stockRoomFindForm.controller';
import { openStockRoomLocFindForm } from '../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
import { openToolTypeFindForm } from '../../common/toolTypeFindForm/toolTypeFindForm.controller';
import { openWorkCenterFindForm } from '../../common/workCenterFindForm/workCenterFindForm.controller';
import CodeMaintenanceController from '../codeMaintenance.controller';

class gtPmHistoryController extends CodeMaintenanceController {
    constructor(gtPmHistoryService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('gtPmHistory', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = codemaintenancedomain;
        this.gtPmHistoryService = gtPmHistoryService;
        this.record = {};
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.screenIsViewOnly = !this.userData.gtData.gtAccessMap.GTfrmGtPmHistRpt239.accessType || this.userData.gtData.gtAccessMap.GTfrmGtPmHistRpt239.accessType != 'E';
        this.activate();
    }

    activate() {
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
            this.record.groupBy = "Asset Number";
            this.record.maintenanceDateTo = new Date();
            let toDate = new Date();
            toDate.setDate(toDate.getDate() - 30);
            this.record.maintenanceDateFrom = toDate;
            this.record.addNewArticle = true;
            this.record.addMonthLy = true;
            this.record.addWeekly = true;
            this.record.addQuarterly = true;
            this.record.addSemiAnnual = true;
            this.record.addAnnual = true;
            this.record.addUses = true;
            this.record.addInterval = true;
        }
    }

    validateDates(a, b) {
        const _MS_PER_DAY = 1000 * 60 * 60 * 24;
        const utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
        const utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());

        return Math.floor((utc2 - utc1) / _MS_PER_DAY);
    }

    triggerReport() {
        if ((this.record.maintenanceDateFrom != null && this.record.maintenanceDateTo == null) || (this.record.maintenanceDateFrom == null && this.record.maintenanceDateTo != null)) {
            this.scope.$emit("SET_WARNING_MESS", "Enter valid date range");
            angular.element('#warningMess').modal('show');
        } else {
            let days = 0;
            if (this.record.maintenanceDateFrom != null && this.record.maintenanceDateTo != null) {
                days = this.validateDates(this.record.maintenanceDateFrom, this.record.maintenanceDateTo);
            } else {
                days = -1;
            }
            if (days >= 0) {
                let params = this.prepParamsForReport();
                this.gtPmHistoryService.printGtPmHistoryReport(params).then(result => {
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
            } else {
                if (days < 0) {
                    this.scope.$emit("SET_WARNING_MESS", "Enter valid date range");
                    angular.element('#warningMess').modal('show');
                }
            }
        }
    }

    prepParamsForReport() {
        let pmTypes = [];
        if (this.record.addNewArticle) {
            pmTypes.push('New Article');
        }
        if (this.record.addWeekly) {
            pmTypes.push('Weekly');
        }
        if (this.record.addMonthLy) {
            pmTypes.push('Monthly');
        }
        if (this.record.addQuarterly) {
            pmTypes.push('Quarterly');
        }
        if (this.record.addSemiAnnual) {
            pmTypes.push('Semi-Annual');
        }
        if (this.record.addAnnual) {
            pmTypes.push('Annual');
        }
        if (this.record.addUses) {
            pmTypes.push('Uses');
        }
        if (this.record.addInterval) {
            pmTypes.push('Interval');
        }
        let params = {
            "maintenanceDateFrom": this.record.maintenanceDateFrom,
            "maintenanceDateTo":   this.record.maintenanceDateTo,
            "assetNumber":         this.record.assetNumber || "",
            "description":         this.record.description || "",
            "categoryCode":        this.record.categoryCode || "",
            "stockRoomLocation":   this.record.stockRoomlocation  || "",
            "assetStatusCode":     this.record.gtStatusCode  || "",
            "workCenter":          this.record.workCenter  || "",
            "locationCode":        this.record.locationCode  || "",
            "assetType":           this.record.gtype  || "",
            "stockRoom":           this.record.stockRoom  || "",
            "pmTypes":             pmTypes,
            "groupBy":             this.record.groupBy,
            "showSqlQuery":        this.record.showSqlQuery,
            "businessUnit":        this.userData.businessUnit,
        };

        return params;
    }

    openAssetNumberFindForm() {
        angular.element( '#assetNumberQuery' ).modal( 'show' );
        openAssetNumberFindForm(this);
    }

    assetNumberFindFormGridClickOK(rows) {
        if (rows.length > 0 && !this.screenIsViewOnly) {
            this.record.assetNumber = rows[0].toolNum;
        }
        angular.element( '#assetNumberQuery' ).modal( 'hide' );
    }

    openAssetStatusFindForm() {
        angular.element( '#assetStatusQuery' ).modal( 'show' );
        openAssetStatusFindForm(this);
    }

    assetStatusFindFormGridMutipleClickOK(rows) {
        if (rows.length > 0 && !this.screenIsViewOnly) {
            this.record.gtStatusCode = rows[0].gtStatusCode;
        }
        angular.element( '#assetStatusQuery' ).modal( 'hide' );
    }

    openWorkCenterFindForm() {
        angular.element( '#workCenterQuery' ).modal( 'show' );
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(row) {
        if (row) {
            if (!this.screenIsViewOnly) {
                this.record.workCenter = row.workCenter;
            }
            angular.element( '#workCenterQuery' ).modal( 'hide' );
        }
    }

    openAssetCategoryFindForm() {
        openAssetCategoryFindForm(this);
        this.hideSubModalEvent('assetCategoryQuery');
    }

    assetCategoryFindFormGridClickOK(data) {
        if (data && !this.screenIsViewOnly) {
            this.record.categoryCode = data.caCategory;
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
        if (data.length > 0 && !this.screenIsViewOnly) {
            this.record.locationCode = data[0].locateCode;
        }
    }

    openAssetTypeFindForm() {
        angular.element('#toolTypeFindFormQuery').modal('show');
        openToolTypeFindForm(this);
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
        openStockRoomFindForm(this);
    }

    stockRoomFindFormGridClickOK(row) {
        angular.element('#stockRoomFindFormQuery').modal('hide');
        if (row.length > 0 && !this.screenIsViewOnly) {
            this.record.stockRoom = row[0].stockRoom;
        }
    }

    hideSubModalEvent(div) {
        angular.element("#" + div).on('hide.bs.modal', () => {
            angular.element('#findAssetQuery').trigger('click');
            angular.element("#" + div).on('hide.bs.modal', () => {});
            setTimeout(() => {
                if ($('.modal').hasClass('in')) {
                    $('body').addClass('modal-open');
                }
            }, 100);
        });
    }

    changeReportOption(value) {
        if (value === true) {
            this.record.supplier = "";
            this.record.siteCode = "";
            this.siteCodeList = [];
        }
    }
}

export default gtPmHistoryController;
