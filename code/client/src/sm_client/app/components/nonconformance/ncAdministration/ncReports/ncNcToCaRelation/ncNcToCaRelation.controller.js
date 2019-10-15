// LINT_TAG 5DBE0024900811EDE375CC466673470608FCE072C10FE0FFF5616FC630CC61BB
'use strict';
import $log from 'hlog';
import ncReportsController from '../ncReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProcessCodeFindForm } from '../../../../common/processCodeFindForm/processCodeFindForm.controller';

class ncNcToCaRelationController extends ncReportsController {
    constructor(ncNcToCaRelationService, dataService, $state, ncprocessreporttypedomain, $stateParams, $q, $scope, $timeout) {
        super('ncNcToCaRelation', dataService, ncprocessreporttypedomain, ncNcToCaRelationService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncprocessreporttypedomain;
        this.ncNcToCaRelationService = ncNcToCaRelationService;
        this.record = {};
        this.userData = this.dataService.getUser().getUserData();

        this.activate();
        this.resetFields();
        let self = this;
        $scope.$on('tip:logout', () => {
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    activate() {
        super.activate();
    }

    downloadReport() {
        let form = this.constructDownloadForm();
        form.submit();
        document.body.removeChild( form );
        return;
    }

    constructDownloadForm () {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'nc/ncToCaRelation';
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
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.ncNumber = this.record.ncNumber ? this.record.ncNumber : "";
        params.ncLocation = this.record.locationCode ? this.record.locationCode : "";
        params.ncPn = this.record.partNumber ? this.record.partNumber : "";
        params.processCode = this.record.processCode ? this.record.processCode : "";
        params.showSqlQuery = this.record.showSqlQuery;
        return params;
    }

    resetFields() {
        this.record.ncNumber = null;
        this.record.locationCode = null;
        this.record.partNumber = null;
        this.record.processCode = null;
        this.record.showSqlQuery = false;
    }

    //Find Form Start
    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "NC";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        this.record.locationCode = data[0].locateCode;
    }

    openPartFind () {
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
    //Find Form End
}

export default ncNcToCaRelationController;