// LINT_TAG 5A48B513CCEBBC9D34BD5199745239145FBCD4B2AEE14B8AD719751B40602058
'use strict';
import $log from 'hlog';
import ncReportsController from '../ncReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProcessCodeFindForm } from '../../../../common/processCodeFindForm/processCodeFindForm.controller';

class ncNcToCaRelationController extends ncReportsController {
    constructor(ncNcToCaRelationService, dataService, $state, ncreportsdomain, $stateParams, $q, $scope, $timeout) {
        super('ncNcToCaRelation', dataService, ncreportsdomain, ncNcToCaRelationService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncreportsdomain;
        this.ncNcToCaRelationService = ncNcToCaRelationService;
        this.record = {};
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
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

    chooseDownloadReportType() {
        this.domain.downloadReportScope = this;
        angular.element('#downloadCommentsModel').modal('show');
    }

    downloadReport() {
        var params = this.prepParamsForReport();
        this.dataService.printNcToCa(params).then(result => {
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
        params.isReportTypePDF = this.domain.reportType.value == "PDF" ? true : false;
        return params;
    }

    resetFields() {
        this.record.ncNumber = null;
        this.record.locationCode = null;
        this.record.partNumber = null;
        this.record.processCode = null;
        this.record.showSqlQuery = false;
        this.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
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