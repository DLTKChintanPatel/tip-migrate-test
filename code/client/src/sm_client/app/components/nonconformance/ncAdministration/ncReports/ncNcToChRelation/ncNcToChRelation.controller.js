// LINT_TAG FB6B9B6E5CE7F4E72EA6B2A80ABB011C3D8AEC744169F5C55E86C354F331FE43
'use strict';
import $log from 'hlog';
import ncReportsController from '../ncReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { downloadFileFromServer } from '../../../../common/downloadFile/downloadFile.controller';

class ncNcToChRelationController extends ncReportsController {
    constructor(ncNcToChRelationService, dataService, $state, ncreportsdomain, $stateParams, $q, $scope, $timeout) {
        super('ncNcToChRelation', dataService, ncreportsdomain, ncNcToChRelationService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncreportsdomain;
        this.ncNcToChRelationService = ncNcToChRelationService;
        this.record = {};
        this.userData = this.dataService.getUser().getUserData();

        this.activate();
        this.resetFields();
        let self = this;
        this.ncNumberMRUValues = this.dataService.getMRUList("ncNumberMRU");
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
        angular.element('#downloadCommentsModel').modal('hide');
        downloadFileFromServer('PUT', 'nc/ncToChRelation', this.prepParamsForReport());
    }

    // constructDownloadForm () {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'nc/ncToChRelation';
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
        if (this.record.ncNumber) {
            this.dataService.addMRUEntry('ncNumberMRU', this.record.ncNumber);
        }
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.ncNumber = this.record.ncNumber ? this.record.ncNumber : "";
        params.ncLocation = this.record.locationCode ? this.record.locationCode : "";
        params.showSqlQuery = this.record.showSqlQuery;
        params.isReportTypePDF = this.domain.reportType.value == "PDF" ? true : false;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        return params;
    }

    resetFields() {
        this.record.ncNumber = null;
        this.record.locationCode = null;
        this.record.showSqlQuery = false;
        this.domain.reportType = { 'value': 'PDF', 'text': this.vari[0].PDF_FILE };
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
    //Find Form End
}

export default ncNcToChRelationController;