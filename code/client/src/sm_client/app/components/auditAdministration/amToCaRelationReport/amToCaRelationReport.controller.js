// LINT_TAG 1CB8BB62D9E9738163F4CA2B404ACB780F9C55E872F56E282611AD638941D189
'use strict';
import $log from 'hlog';
import auditAdministrationController from '../auditAdministration.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProcessCodeFindForm } from '../../common/processCodeFindForm/processCodeFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import moment from 'moment';
class amToCaRelationReportController extends auditAdministrationController {
    constructor(amToCaRelationReportService, dataService, $state, auditadministrationdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('amToCaRelationReport', dataService, auditadministrationdomain, $state, $stateParams, $q, $scope);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = auditadministrationdomain;
        this.amToCaRelationReportService = amToCaRelationReportService;
        this.record = [];
        this.record.statusSelection = "A";
        this.record.showInactive = false;
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.activate();
        this.messageDialogBoxService = messageDialogBoxService;
        this.siteCodeList = [];
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(this);

        $scope.$on( 'tip:logout', () => {
            $log.info( "amToCaRelationReport tip:logout" );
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

    activate() {
        super.activate();
        this.auditTypes = [];
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.amToCaRelationReportService.AmTypeToCommCritAuditList( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.auditTypes = data.amTypes.sort((item1, item2)=> item1.auditTypeCode.localeCompare(item2.auditTypeCode));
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
        this.fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        if (!this.isValid(this.record)) {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK);
            return ;
        }
        if (this.record.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.partNumber);
        }
        if (this.record.supplier) {
            this.dataService.addMRUEntry('supplierMRU', this.record.supplier);
        }
        this.downloadReport();
    }

    downloadReport () {
        downloadFileFromServer('PUT', 'audit/amToCaRelationReport', this.prepParamsForReport());
    }

    // constructDownloadForm () {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'audit/amToCaRelationReport';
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
            "auditType":           type,
            "amSn":                this.record.amsn != null && this.record.amsn != undefined ? this.record.amsn : "",
            "supplier":            this.record.supplier ? this.record.supplier : "",
            "siteCode":            this.record.siteCode ? this.record.siteCode : "",
            "location":            this.record.location ? this.record.location : "",
            "project":             this.record.project ? this.record.project : "",
            "factoryCode":         this.record.factoryCode ? this.record.factoryCode : "",
            "assignedTo":          this.record.assignedTo ? this.record.assignedTo : "",
            "toBeAudited":         this.record.toBeAudited ? this.record.toBeAudited : "",
            "partNumber":          this.record.partNumber ? this.record.partNumber : "",
            "processCode":         this.record.processCode ? this.record.processCode : "",
            "programCode":         this.record.programCode ? this.record.programCode : "",
            "toDate":              this.record.dateCreatedTo ? this.dateToFrmtDate(this.record.dateCreatedTo) : null,
            "fromDate":            this.record.dateCreatedFrom ? this.dateToFrmtDate(this.record.dateCreatedFrom) : null,
            "statusSelection":     this.record.statusSelection,
            "showInactive":        this.record.showInactive,
            "businessUnit":        this.userData.businessUnit,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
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
        this.siteCodeList = [];
        if (selectedRow.siteCode) {
            this.siteCodeList.push(selectedRow.siteCode);
            this.record.siteCode = this.siteCodeList[0];
        }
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
        openPersonApprovalGroupModal(this, "AM_IDENTIFICATION");
    }

    openToBeAuditedFindForm() {
        this.loginIdFind = "toBe";
        openPersonApprovalGroupModal(this, "AM_IDENTIFICATION");
    }

    setValueFromAssigneeFindForm(newValue) {
        if (this.loginIdFind == "assignedTo") {
            this.record.assignedTo = newValue;
        } else if (this.loginIdFind == "toBe") {
            this.record.toBeAudited = newValue;
        }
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

    clearFields() {
        this.record = {};
        this.siteCodeList = [];
        this.record.statusSelection = "A";
        this.record.showInactive = false;
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.activate();
    }
}

export default amToCaRelationReportController;
