// LINT_TAG E527D145146757EF87BB9E0A71CCC09AB625FF80290C86F83F50C2A477499D2A
'use strict';
import $log from 'hlog';
import caReportsController from '../caReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProgramFindForm } from '../../../../common/programFindForm/programFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';

class caReportsLateLetterController extends caReportsController {
    constructor(caReportsLateLetterService, dataService, $state, careportsdomain, $stateParams, $q, $scope, $timeout) {
        super('caReportsLateLetter', dataService, careportsdomain, caReportsLateLetterService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = careportsdomain;
        this.caReportsLateLetterService = caReportsLateLetterService;
        this.record = [];
        this.setupReport();
        this.activate();
    }

    activate(){
    }

    triggerReport(){
        this.downloadReport();
    }

    downloadReport () {
        let form = this.constructDownloadForm();
        form.submit();
        document.body.removeChild( form );
        return;
    }


    constructDownloadForm () {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'ca/lateLetter';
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
            caType: this.record.caType != undefined ? this.record.caType : "",
            caNumber: this.record.caNumber != undefined ? this.record.caNumber : "",
            siteCode: this.record.siteCode != undefined ? this.record.siteCode : "",
            caPn: this.record.caPn != undefined ? this.record.caPn : "",
            caLocation: this.record.caLocation != undefined ? this.record.caLocation : "",
            caWhoResp: this.record.caWhoResp != undefined ? this.record.caWhoResp : "",
            caSupplier: this.record.caSupplier != undefined ? this.record.caSupplier : "",
            caFactoryCode: this.record.caFactoryCode != undefined ? this.record.caFactoryCode : "",
            caContract: this.record.caContract != undefined ? this.record.caContract : "",
            caProject: this.record.caProject != undefined ? this.record.caProject : "",
            caPriority: this.record.caPriority != undefined ? this.record.caPriority : "",
            caProgramcode: this.record.caProgramcode != undefined ? this.record.caProgramcode : "",
            actionLetter: this.record.actionLetter == 'T' ? true : false,
            includeImage: this.record.includeImage,
            businessUnit: this.userData.businessUnit,
        };

        return params;
    }

    setupReport(){
        this.record.actionLetter = 'F';
        this.record.includeImage = true;
    }

    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "CA";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        this.record.caLocation = data[0].locateCode;
    }

    openPartFind () {
        angular.element( '#partNumberQuery' ).modal( 'show' );
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if(rowData && rowData[0].partNumber){
            this.record.caPn = rowData[0].partNumber;
        }
    }

    openProgramFindForm () {
        angular.element( '#programQuery' ).modal( 'show' );
        openProgramFindForm( this );
    }

    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.record.caProgramcode = selectedRow[0].programCode;
    }

    openFactoryFindForm () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this );
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.record.caFactoryCode = selectedRow[0].factoryCode;
    }

    openProjectFindForm () {
        angular.element( '#projectQuery' ).modal( 'show' );
        openProjectFindForm( this );
    }

    projectFindFormGridClickOK ( selectedRow ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        this.record.caProject = selectedRow[0].project;
    }

    openContractFindForm () {
        angular.element( '#contractQuery' ).modal( 'show' );
        openContractFindForm( this );
    }

    contractFindFormGridClickOK ( selectedRow ) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        this.record.caContract = selectedRow[0].contract;
    }

    openSupplierFindForm () {
        angular.element( '#supplierQuery' ).modal( 'show' );
        openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        this.record.caSupplier = selectedRow.supplierNumber;
    }
}

export default caReportsLateLetterController;
