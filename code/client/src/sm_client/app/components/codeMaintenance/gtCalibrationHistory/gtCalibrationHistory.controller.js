// LINT_TAG 94992008CB8B8595BB984059B1041C61BFE98DC63227C472A746695346E7A204
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openToolTypeFindForm } from '../../common/toolTypeFindForm/toolTypeFindForm.controller';
import { openStockRoomFindForm } from '../../common/stockRoomFindForm/stockRoomFindForm.controller';
import { openWorkCenterFindForm } from '../../common/workCenterFind/workCenterFind.controller';
import { openAssetStatusFindForm } from '../../common/assetStatusFindForm/assetStatusFindForm.controller';
import { openStockRoomLocFindForm } from '../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openAssetCategoryFindForm } from '../../common/assetCategoryFindForm/assetCategoryFindForm.controller';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';

class gtCalibrationScheduleController extends CodeMaintenanceController {
    constructor(gtcalibrationhistoryservice, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('gtCalibrationHistory', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = codemaintenancedomain;
        this.gtCalibrationHistoryService = gtcalibrationhistoryservice;
        this.record = {};
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        /* Initial reportType for download form selector (*.xls or *.pdf) */
        this.domain.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
        // this.screenIsViewOnly = !this.userData.gtData.gtAccessMap.GTfrmGtCalibHistRpt239.accessType || this.userData.gtData.gtAccessMap.GTfrmGtCalibHistRpt239.accessType != 'E';
        this.activate();
    }

    activate() {
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
            this.record.groupBy = "AN";
            this.record.dateCreatedTo = new Date();
            let toDate = new Date();
            toDate.setDate(toDate.getDate() - 30);
            this.record.dateCreatedFrom = toDate;
            this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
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
            } else {
                days = -1;
            }

            if (days >= 0) {
                this.domain.downloadReportScope = this;
                angular.element('#downloadCommentsModel').modal('show');
            } else {
                if (days < 0) {
                    this.scope.$emit("SET_WARNING_MESS", "Enter valid date range");
                    angular.element('#warningMess').modal('show');
                }
            }
        }
    }

    downloadReport () {
        angular.element('#downloadCommentsModel').modal('hide');
        downloadFileFromServer('POST', 'gt/gtCalibrationHistory', this.prepParamsForReport());
        this.domain.downloadReportScope = undefined;
    }

    prepParamsForReport () {
        if (this.record.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
        let params = {
            "dateCreatedFrom": this.record.dateCreatedFrom ? this.dateToFrmtDate(this.record.dateCreatedFrom) : null,
            "dateCreatedTo":   this.record.dateCreatedTo ? this.dateToFrmtDate(this.record.dateCreatedTo) : null,
            "toolNum":         this.record.toolNum ? this.record.toolNum : "",
            "category":        this.record.category ? this.record.category : "",
            "location":        this.record.location ? this.record.location : "",
            "gtStatusCode":    this.record.gtStatusCode ? this.record.gtStatusCode : "",
            "workCenter":      this.record.workCenter ? this.record.workCenter : "",
            "locationCode":    this.record.locationCode ? this.record.locationCode : "",
            "gtype":           this.record.gtype ? this.record.gtype : "",
            "stockRoom":       this.record.stockRoom ? this.record.stockRoom : "",
            "groupBy":         this.record.groupBy,
            "businessUnit":    this.userData.businessUnit,
            "showSql":         this.record.showSqlQuery ? "T" : "F",
            "isReportTypePDF": this.domain.reportType.value == "PDF"
        };

        return params;
    }

    openLocationCodeFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "GT";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        if (data && data.length > 0 && !this.screenIsViewOnly) {
            this.record.locationCode = data[0].locateCode;
        }
    }

    openAssetTypeFindForm() {
        angular.element( '#toolTypeFindFormQuery' ).modal( 'show' );
        openToolTypeFindForm(this, false, true);
    }

    toolTypeFindFormGridClickOK(row) {
        angular.element( '#toolTypeFindFormQuery' ).modal( 'hide' );
        if (row && row.length > 0 && !this.screenIsViewOnly) {
            this.record.gtype = row[0].gtype;
        }
    }

    openStockRoomForm() {
        angular.element( '#stockRoomFindFormQuery' ).modal( 'show' );
        openStockRoomFindForm(this, false, true);
    }

    stockRoomFindFormGridClickOK(row) {
        angular.element( '#stockRoomFindFormQuery' ).modal( 'hide' );
        if (row && row.length > 0 && !this.screenIsViewOnly) {
            this.record.stockRoom = row[0].stockRoom;
        }
    }

    openWorkCenterFindForm() {
        angular.element( '#workCenterQuery' ).modal( 'show' );
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(row) {
        if (!this.screenIsViewOnly) {
            this.record.workCenter = row.workCenter;
        }
        angular.element( '#workCenterQuery' ).modal( 'hide' );
    }

    openAssetStatusFindForm() {
        angular.element( '#assetStatusQuery' ).modal( 'show' );
        openAssetStatusFindForm(this);
    }

    assetStatusFindFormGridMutipleClickOK(rows) {
        if (rows && rows.length > 0 && !this.screenIsViewOnly) {
            this.record.gtStatusCode = rows[0].gtStatusCode;
        }
        angular.element( '#assetStatusQuery' ).modal( 'hide' );
    }

    openStockRoomLocationFindForm() {
        angular.element( '#stockRoomFamilyQuery' ).modal( 'show' );
        openStockRoomLocFindForm(this);
    }

    stockRoomLocFindFormGridClickOK(rows) {
        if (rows && rows.length > 0 && !this.screenIsViewOnly) {
            this.record.location = rows[0].location;
        }
        angular.element( '#stockRoomFamilyQuery' ).modal( 'hide' );
    }

    openAssetNumberFindForm() {
        angular.element( '#assetNumberQuery' ).modal( 'show' );
        openAssetNumberFindForm(this);
    }

    assetNumberFindFormGridClickOK(rows) {
        if (rows && rows.length > 0 && !this.screenIsViewOnly) {
            this.record.toolNum = rows[0].toolNum;
        }
        angular.element( '#assetNumberQuery' ).modal( 'hide' );
    }

    openAssetCatagoryFindForm() {
        openAssetCategoryFindForm(this, false);
    }

    assetCategoryFindFormGridClickOK(row) {
        if (row && !this.screenIsViewOnly) {
            this.record.category = row.caCategory;
        }
        angular.element('#assetCategoryQuery').modal('hide');
    }
}

export default gtCalibrationScheduleController;
