// LINT_TAG 7385B526073827615442F0CF4353D3E986CDDEA272C461F55C5AA41912A3D668
'use strict';
import $log from 'hlog';
import auditAdministrationController from '../auditAdministration.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProcessCodeFindForm } from '../../common/processCodeFindForm/processCodeFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';
import moment from 'moment';
class auditCompletionReportController extends auditAdministrationController {
    constructor(auditCompletionReportService, dataService, $state, auditadministrationdomain, $stateParams, $q, $scope) {
        super('auditCompletionReport', dataService, auditadministrationdomain, $state, $stateParams, $q, $scope);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = auditadministrationdomain;
        this.auditCompletionReportService = auditCompletionReportService;
        this.record = [];
        this.record.reportOption = "S";
        this.record.groupBy = "A";
        this.record.showInactive = false;
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.activate();

        $scope.$on( 'tip:logout', () => {
            $log.info( "auditCompletionReport tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        });
    }

    clearFields() {
        this.record = [];
        this.record.reportOption = "S";
        this.record.groupBy = "A";
        this.record.showInactive = false;
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.activate();
    }

    activate() {
        this.auditTypes = [];
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.auditCompletionReportService.AmTypeToCommCritAuditList( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.auditTypes = data.amTypes;
                    this.record.auditType = data.amTypes;
                }
            } );
    }

    isValid(record) {
        if (moment(record.dateCreatedFrom).isAfter(record.dateCreatedTo)) {
            return false;
        }
        return true;
    }

    triggerReport() {
        if (!this.isNullOrEmpty(this.record.dateCreatedFrom) && !this.isNullOrEmpty(this.record.dateCreatedTo) && !this.isValid(this.record)) {
            this.scope.$emit("SET_WARNING_MESS", this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE);
            angular.element('#warningMess').modal('show');
            return ;
        }
        this.fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        if (this.record.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.partNumber);
        }
        this.downloadReport();
    }

    downloadReport () {
        downloadFileFromServer('POST', 'audit/auditCompletionReport', this.prepParamsForReport());
    }

    // constructDownloadForm () {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'audit/auditCompletionReport';
    //     var form = document.createElement( "form" );
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm( form );

    //     document.body.appendChild( form );

    //     return form;
    // }

    // addFieldsToDownloadForm ( form ) {
    //     let params = this.prepParamsForReport();

    //     Object.keys( params ).forEach( function ( key ) {
    //         var value = params[key];

    //         var hiddenField = document.createElement( "input" );
    //         hiddenField.setAttribute( "type", "hidden" );
    //         hiddenField.setAttribute( "name", key );
    //         hiddenField.setAttribute( "value", value );

    //         form.appendChild( hiddenField );
    //     } );
    // }

    prepParamsForReport () {
        let status = [];

        let type = [];
        for (var i = 0; i < this.record.auditType.length; i++) {
            type.push(this.record.auditType[i].auditTypeCode);
        }

        let params = {
            "auditType":    type,
            "amSn":         this.record.amsn != null && this.record.amsn != undefined ? this.record.amsn : "",
            "supplier":     this.record.supplier ? this.record.supplier : "",
            "siteCode":     this.record.siteCode ? this.record.siteCode : "",
            "location":     this.record.location ? this.record.location : "",
            "project":      this.record.project ? this.record.project : "",
            "factoryCode":  this.record.factoryCode ? this.record.factoryCode : "",
            "assignedTo":   this.record.assignedTo ? this.record.assignedTo : "",
            "toBeAudited":  this.record.toBeAudited ? this.record.toBeAudited : "",
            "partNumber":   this.record.partNumber ? this.record.partNumber : "",
            "processCode":  this.record.processCode ? this.record.processCode : "",
            "programCode":  this.record.programCode ? this.record.programCode : "",
            "toDate":       this.record.dateCreatedTo,
            "fromDate":     this.record.dateCreatedFrom,
            "reportOption": this.record.reportOption,
            "showInactive": this.record.showInactive,
            "businessUnit": this.userData.businessUnit,
            "groupBy":      this.record.groupBy,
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
        this.updatedSupplier();
    }

    updatedSupplier() {
        this.record.siteCode = "";
        this.validateSupplierAndGetSiteCodes();
    }

    validateSupplierAndGetSiteCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.record.supplier
        };
        this.dataService.getSupplierName(params).then(data => {
            $log.info("getSupplierName result: ", data);
            this.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
            if (this.siteCodeList && this.siteCodeList.length && this.siteCodeList.length == 1) {
                this.record.siteCode = this.siteCodeList[0];
            }
        });
    }

    openLocationCodeFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "AM";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        this.record.location = data[0].locateCode;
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
        if (this.loginIdFind == "assignedTo") {
            this.record.assignedTo = data[0].loginId;
        } else {
            this.record.toBeAudited = data[0].loginId;
        }
    }

    openToBeAuditedFindForm() {
        this.loginIdFind = "toBe";
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    openPartNumberFindForm () {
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
}

export default auditCompletionReportController;
