// LINT_TAG B85D63737EE64A00017357C1F34DDF5888B6206A64FF0C4DD7DC0D030CEF98D5
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
// import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
// import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
// import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
// import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
// import { openProcessCodeFindForm } from '../../common/processCodeFindForm/processCodeFindForm.controller';
// import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openToolTypeFindForm } from '../../common/toolTypeFindForm/toolTypeFindForm.controller';
import { openStockRoomFindForm } from '../../common/stockRoomFindForm/stockRoomFindForm.controller';
import { openWorkCenterFindForm } from '../../common/workCenterFind/workCenterFind.controller';
import { openProcedureCodeFindForm } from '../../common/procedureCodeFindForm/procedureCodeFindForm.controller';
import { openAssetStatusFindForm } from '../../common/assetStatusFindForm/assetStatusFindForm.controller';
import { openStockRoomLocFindForm } from '../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';

class gtCalibrationScheduleController extends CodeMaintenanceController {
    constructor(gtCalibrationScheduleService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('gtCalibrationSchedule', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = codemaintenancedomain;
        this.gtCalibrationScheduleService = gtCalibrationScheduleService;
        this.record = {};
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.activate();
    }

    activate() {
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
            this.record.groupBy = "S";
            this.record.reportSelection = "D";
            this.record.reportOption = "P";
            this.record.orderBy = "D";
            this.record.useToolFilter = true;
            this.record.dateCreatedFrom = new Date();
            let toDate = new Date();
            toDate.setDate(toDate.getDate() + 30);
            this.record.dateCreatedTo = toDate;
            this.siteCodeList = [];
        }
    }

    monthDiff(d1, d2) {
        var months;
        months = (d2.getFullYear() - d1.getFullYear()) * 12;
        months -= d1.getMonth() + 1;
        months += d2.getMonth();
        return months <= 0 ? 0 : months;
    }

    triggerReport() {
        let month = this.monthDiff(this.record.dateCreatedFrom, this.record.dateCreatedTo);
        console.log(month);
        if (month >= 0) {
            this.downloadReport();
        } else {
            this.scope.$emit("SET_WARNING_MESS", "Enter valid date range");
            angular.element('#warningMess').modal('show');
        }
    }

    downloadReport () {
        let form = this.constructDownloadForm();
        form.submit();
        document.body.removeChild( form );
        return;
    }

    constructDownloadForm () {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'gt/gtCalibrationSchedule';
        var form = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm( form );

        document.body.appendChild( form );

        return form;
    }

    addFieldsToDownloadForm ( form ) {
        let params = this.prepParamsForReport();

        Object.keys( params ).forEach( function ( key ) {
            var value = params[key];

            var hiddenField = document.createElement( "input" );
            hiddenField.setAttribute( "type", "hidden" );
            hiddenField.setAttribute( "name", key );
            hiddenField.setAttribute( "value", value );

            form.appendChild( hiddenField );
        } );
    }

    prepParamsForReport () {
        let params = {
            "dateCreatedFrom": this.record.dateCreatedFrom,
            "dateCreatedTo":   this.record.dateCreatedTo,
            "toolNum":         this.record.toolNum ? this.record.toolNum : "",
            "category":        this.record.category ? this.record.category : "",
            "location":        this.record.location ? this.record.location : "",
            "gtStatusCode":    this.record.gtStatusCode ? this.record.gtStatusCode : "",
            "commRefNum":      this.record.commRefNum ? this.record.commRefNum : "",
            "workCenter":      this.record.workCenter ? this.record.workCenter : "",
            "locationCode":    this.record.locationCode ? this.record.locationCode : "",
            "technician":      this.record.technician ? this.record.technician : "",
            "supplier":        this.record.supplier ? this.record.supplier : "",
            "siteCode":        this.record.siteCode ? this.record.siteCode : "",
            "gtype":           this.record.gtype ? this.record.gtype : "",
            "stockRoom":       this.record.stockRoom ? this.record.stockRoom : "",
            "useToolFilter":   this.record.useToolFilter,
            "groupBy":         this.record.groupBy,
            "reportSelection": this.record.reportSelection,
            "reportOption":    this.record.reportOption,
            "orderBy":         this.record.orderBy,
            "businessUnit":    this.userData.businessUnit,
        };

        return params;
    }

    openSupplierFindForm () {
        angular.element( '#supplierQuery' ).modal( 'show' );
        openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        this.record.supplier = selectedRow.supplierNumber;
    }

    validateSupplierAndGetSiteCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.record.supplier
        };
        let self = this;
        this.dataService.getSupplierName(params).then(data => {
            $log.info("getSupplierName result: ", data);
            self.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
            self.siteCodeList.sort();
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
        this.record.locationCode = data[0].locateCode;
    }

    openProjectFindForm () {
        angular.element( '#projectQuery' ).modal( 'show' );
        openProjectFindForm( this );
    }

    projectFindFormGridClickOK ( selectedRow ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        this.record.project = selectedRow[0].project;
        this.record.contract = selectedRow[0].contract;
        this.record.priorityRating = selectedRow[0].priorityRating;
    }

    openFactoryCodeFindForm () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this );
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.record.factoryCode = selectedRow[0].factoryCode;
    }

    openAssignedToFindForm() {
        this.loginIdFind = "assignedTo";
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.loginIdFind === "assignedTo") {
            this.record.supplier = data[0].loginId;
        }
        if (this.loginIdFind === "technician") {
            this.record.technician = data[0].loginId;
        }
    }

    openToBeAuditedFindForm() {
        angular.element('#loginIdQuery').modal('show');
        this.loginIdFind = "technician";
        openLoginIdFindForm(this, false);
    }

    openPartNumberFindForm () {
        angular.element( '#partNumberQuery' ).modal( 'show' );
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0].partNumber) {
            this.record.partNumber = rowData[0].partNumber;
        }
    }

    openProcessCodeFindForm () {
        angular.element( '#processCodeQuery' ).modal( 'show' );
        openProcessCodeFindForm( this );
    }

    processCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#processCodeQuery' ).modal( 'hide' );
        this.record.processCode = selectedRow[0].processCode;
    }

    openProgramCodeFindForm () {
        angular.element( '#programQuery' ).modal( 'show' );
        openProgramFindForm( this );
    }

    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.record.programCode = selectedRow[0].programCode;
    }

    openAssetTypeFindForm() {
        angular.element( '#toolTypeFindFormQuery' ).modal( 'show' );
        openToolTypeFindForm(this);
    }

    toolTypeFindFormGridClickOK(row) {
        angular.element( '#toolTypeFindFormQuery' ).modal( 'hide' );
        if (row.length > 0) {
            this.record.gtype = row[0].gtype;
        }
    }

    openStockRoomForm() {
        angular.element( '#stockRoomFindFormQuery' ).modal( 'show' );
        openStockRoomFindForm(this);
    }

    stockRoomFindFormGridClickOK(row) {
        angular.element( '#stockRoomFindFormQuery' ).modal( 'hide' );
        if (row.length > 0) {
            this.record.stockRoom = row[0].stockRoom;
        }
    }

    openWorkCenterFindForm() {
        angular.element( '#workCenterQuery' ).modal( 'show' );
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(row) {
        this.record.workCenter = row.workCenter;
        angular.element( '#workCenterQuery' ).modal( 'hide' );
    }

    openProcedureCodeFindForm() {
        angular.element( '#ProcedureCodeQuery' ).modal( 'show' );
        openProcedureCodeFindForm(this);
    }

    procedureCodeFindFormGridClickOK(rows) {
        angular.element( '#ProcedureCodeQuery' ).modal( 'hide' );
        if (rows.length > 0) {
            this.record.commRefNum = rows[0].commRefNum;
        }
    }

    openAssetStatusFindForm() {
        angular.element( '#assetStatusQuery' ).modal( 'show' );
        openAssetStatusFindForm(this);
    }

    assetStatusFindFormGridMutipleClickOK(rows) {
        if (rows.length > 0) {
            this.record.gtStatusCode = rows[0].gtStatusCode;
        }
        angular.element( '#assetStatusQuery' ).modal( 'hide' );
    }

    openStockRoomLocationFindForm() {
        angular.element( '#stockRoomFamilyQuery' ).modal( 'show' );
        openStockRoomLocFindForm(this);
    }

    stockRoomLocFindFormGridClickOK(rows) {
        if (rows.length > 0) {
            this.record.location = rows[0].location;
        }
        angular.element( '#stockRoomFamilyQuery' ).modal( 'hide' );
    }

    openAssetNumberFindForm() {
        angular.element( '#assetNumberQuery' ).modal( 'show' );
        openAssetNumberFindForm(this);
    }

    assetNumberFindFormGridClickOK(rows) {
        if (rows.length > 0) {
            this.record.toolNum = rows[0].toolNum;
        }
        angular.element( '#assetNumberQuery' ).modal( 'hide' );
    }

    changeReportOption(value) {
        if (value == true) {
            this.record.supplier = "";
            this.record.siteCode = "";
            this.siteCodeList = [];
        }
    }
}

export default gtCalibrationScheduleController;
