// LINT_TAG F9AE822C940057F12E2F9E6C7AE881953D3ADEC9EBA8B3C8E582D5ECDA605095
'use strict';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openStockRoomFindForm } from '../../common/stockRoomFindForm/stockRoomFindForm.controller';
import { openStockRoomLocFindForm } from '../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openToolTypeFindForm } from '../../common/toolTypeFindForm/toolTypeFindForm.controller';
import { openWorkCenterFindForm } from '../../common/workCenterFindForm/workCenterFindForm.controller';
import CodeMaintenanceController from '../codeMaintenance.controller';

class gtAssetsCurrentlyInUseController extends CodeMaintenanceController {
    constructor(gtAssetsCurrentlyInUseService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('gtAssetsCurrentlyInUse', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = codemaintenancedomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.gtAssetsCurrentlyInUseService = gtAssetsCurrentlyInUseService;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.record = {};
        this.screenIsViewOnly = !this.userData.gtData.gtAccessMap.GTfrmGtCurrInUseRpt245 || this.userData.gtData.gtAccessMap.GTfrmGtCurrInUseRpt245.accessType != 'E';
        this.activate();
    }

    activate() {
        this.supplierMRUValues = this.dataService.getMRUList('supplierMRU');
        this.siteCodeList = [];
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
            this.record.dateTakenTo = new Date();
            let toDate = new Date();
            toDate.setDate(toDate.getDate() - 30);
            this.record.dateTakenFrom = toDate;
            this.record.transaction = 'E';
            this.record.toolNum = null;
            this.record.stockRoomLocation = null;
            this.record.employee = null;
            this.record.dateDueFrom = null;
            this.record.dateDueTo = null;
            this.record.factoryCode = null;
            this.record.workCenter = null;
            this.record.locationCode = null;
            this.record.siteCode = null;
            this.record.supplier = null;
            this.record.shipperDocFrom = null;
            this.record.shipperDocTo = null;
            this.record.shipperNumber = null;
            this.record.groupByFactoryCode = false;
            this.record.showQuery = false;
        }
    }

    monthDiff(fromDate, toDate) {
        if (!fromDate || !toDate) {
            return -1;
        } else {
            return (toDate - fromDate) / (1000 * 60 * 60 * 24);
        }
    }

    triggerReport() {
        let dateTakenDiff = this.monthDiff(this.record.dateTakenFrom, this.record.dateTakenTo);
        let dateDueDiff = 1;
        let shipperDocDiff = 1;
        if (this.record.dateDueFrom || this.record.dateDueTo) {
            dateDueDiff = this.monthDiff(this.record.dateDueFrom, this.record.dateDueTo);
        }
        if (this.record.shipperDocFrom || this.record.shipperDocTo) {
            shipperDocDiff = this.monthDiff(this.record.shipperDocFrom, this.record.shipperDocTo);
        }
        if (dateTakenDiff >= 0 && dateDueDiff >= 0 && shipperDocDiff >= 0) {
            this.downloadReport();
        } else {
            this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_DATE_RANGE, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    downloadReport () {
        let params = this.prepParamsForReport();
        if (params) {
            this.dataService.printGtAssetsCurrInUseReport(params).then(result => {
                let contentDispositionHeader = result.headers('Content-Disposition');
                let fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
                let file = new Blob([ result.data ], { "type": 'octet/stream' });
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
    }

    prepParamsForReport () {
        let params = {
            "dateTakenFrom":      this.record.dateTakenFrom ? this.dateToFrmtDate(this.record.dateTakenFrom) : null,
            "dateTakenTo":        this.record.dateTakenTo ? this.dateToFrmtDate(this.record.dateTakenTo) : null,
            "transaction":        this.record.transaction || "",
            "toolNum":            this.record.toolNum || "",
            "stockRoomLocation":  this.record.stockRoomLocation || "",
            "employee":           this.record.employee ? this.record.employee.toLowerCase() : "",
            "dateDueFrom":        this.record.dateDueFrom ? this.dateToFrmtDate(this.record.dateDueFrom) : null,
            "dateDueTo":          this.record.dateDueTo ? this.dateToFrmtDate(this.record.dateDueTo) : null,
            "factoryCode":        this.record.factoryCode || "",
            "locationCode":       this.record.locationCode || "",
            "siteCode":           this.record.siteCode || "",
            "supplier":           this.record.supplier || "",
            "shipperDocFrom":     this.record.shipperDocFrom ? this.dateToFrmtDate(this.record.shipperDocFrom) : null,
            "shipperDocTo":       this.record.shipperDocTo ? this.dateToFrmtDate(this.record.shipperDocTo) : null,
            "shipperNumber":      this.record.shipperNumber || "",
            "gtype":              this.record.gtype || "",
            "stockRoom":          this.record.stockRoom || "",
            "businessUnit":       this.userData.businessUnit,
            "groupByFactoryCode": this.record.groupByFactoryCode ? "T" : "F",
            "showQuery":          this.record.showQuery ? "T" : "F"
        };

        return params;
    }

    openAssetTypeFindForm() {
        angular.element( '#toolTypeFindFormQuery' ).modal( 'show' );
        openToolTypeFindForm(this);
    }

    toolTypeFindFormGridClickOK(row) {
        angular.element( '#toolTypeFindFormQuery' ).modal( 'hide' );
        if (row && row.length > 0 && !this.screenIsViewOnly) {
            this.record.gtype = row[0].gtype;
        }
    }

    openStockRoomForm() {
        angular.element( '#stockRoomFindFormQuery' ).modal( 'show' );
        openStockRoomFindForm(this);
    }

    stockRoomFindFormGridClickOK(row) {
        angular.element( '#stockRoomFindFormQuery' ).modal( 'hide' );
        if (row && row.length > 0 && !this.screenIsViewOnly) {
            this.record.stockRoom = row[0].stockRoom;
        }
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (rows && rows.length > 0 && !this.screenIsViewOnly) {
            this.record.employee = rows[0].loginId;
        }
    }

    openFactoryCodeFindForm () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this );
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        if (selectedRow && selectedRow.length > 0 && !this.screenIsViewOnly) {
            this.record.factoryCode = selectedRow[0].factoryCode;
        }
        angular.element( '#factoryQuery' ).modal( 'hide' );
    }

    openSupplierFindForm () {
        angular.element( '#supplierQuery' ).modal( 'show' );
        openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow.supplierNumber && !this.screenIsViewOnly) {
            this.record.supplier = selectedRow.supplierNumber;
            this.supplierChanged();
        }
    }

    supplierChanged() {
        this.siteCodeList = [];
        var params = {
            "supplier":     this.record.supplier,
            "businessUnit": this.userData.businessUnit
        };

        return this.dataService.getSupplierSiteCodes(params).then(result => result.data).then(data => {
            if (data.siteCodes) {
                this.siteCodeList = data.siteCodes;
                this.siteCodeList.unshift('');
            }
        });
    }

    openLocationCodeFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "GT";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        if (data && data.length > 0 && this.record.transaction == 'E' && !this.screenIsViewOnly) {
            this.record.locationCode = data[0].locateCode;
        }
    }

    openStockRoomLocationFindForm() {
        angular.element( '#stockRoomFamilyQuery' ).modal( 'show' );
        openStockRoomLocFindForm(this);
    }

    stockRoomLocFindFormGridClickOK(rows) {
        if (rows && rows.length > 0 && !this.screenIsViewOnly) {
            this.record.stockRoomLocation = rows[0].location;
        }
        angular.element( '#stockRoomFamilyQuery' ).modal( 'hide' );
    }

    transactionChanged() {
        if (this.record.transaction == 'E') {
            this.record.siteCode = null;
            this.record.supplier = null;
            this.record.shipperNumber = null;
            this.record.shipperDocFrom = null;
            this.record.shipperDocTo = null;
        } else {
            if (this.record.transaction == 'T') {
                this.record.siteCode = null;
                this.record.supplier = null;
                this.record.shipperNumber = null;
                this.record.shipperDocFrom = null;
                this.record.shipperDocTo = null;
                this.record.dateDueFrom = null;
                this.record.dateDueTo = null;
            }
            this.record.factoryCode = null;
            this.record.workCenter = null;
            this.record.locationCode = null;
            this.record.groupByFactoryCode = false;
        }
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

    openWorkCenterFindForm() {
        angular.element( '#workCenterQuery' ).modal( 'show' );
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(row) {
        if (row && row.length > 0 && this.record.transaction == 'E' && !this.screenIsViewOnly) {
            this.record.workCenter = row[0].workCenter;
        }
        angular.element( '#workCenterQuery' ).modal( 'hide' );
    }
}

export default gtAssetsCurrentlyInUseController;
