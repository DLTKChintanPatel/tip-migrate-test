// LINT_TAG D6A177A68A9FCDE54190A3B5098FEFAE1C5F2E8187BAB383C0DC2161DA18EEA7
'use strict';
import $log from 'hlog';
import ncReportsController from '../ncReports.controller';

class ncReportsParetoController extends ncReportsController {
    constructor(ncReportsParetoService, dataService, $state, ncprocessreporttypedomain, $stateParams, $q, $scope, $timeout) {
        super('ncReportsPareto', dataService, ncprocessreporttypedomain, ncReportsParetoService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncprocessreporttypedomain;
        this.ncReportsParetoService = ncReportsParetoService;
        this.record = [];
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180)
        this.record.dateCreatedFrom = fromDate;
        this.setupReport();
        this.activate();
    }

    activate(){
        this.ncTypes = [];
        this.ncReportsParetoService.getNcTypeList( "", "" )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.ncTypes = data.ncTypeList;
                    this.record.ncType = data.ncTypeList;
                }
            } );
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
        var url = this.API_BASE_URL + 'nc/pareto';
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
        params.ncsn = 123;
        params.businessUnit = this.userData.businessUnit;
        return params;
    }

    setupReport(){
        this.record.reportStyle = "R";
        this.record.paretoOption = "N";
        this.record.groupBy = "partNumber";
        this.record.ncStatus = [
                {value: 'NEW', text:'{{vm.vari[0].NEW_MULTI_SELECT}}'},
                {value: 'SPR', text:'{{vm.vari[0].SPR_MULTI_SELECT}}'},
                {value: 'WCA', text:'{{vm.vari[0].WCA_MULTI_SELECT}}'},
                {value: 'WPD', text:'{{vm.vari[0].WPD_MULTI_SELECT}}'},
                {value: 'WD', text:'{{vm.vari[0].WD_MULTI_SELECT}}'},
                {value: 'WA', text:'{{vm.vari[0].WA_MULTI_SELECT}}'},
                {value: 'WCL', text:'{{vm.vari[0].WCL_MULTI_SELECT}}'},
                {value: 'CLS', text:'{{vm.vari[0].CLS_MULTI_SELECT}}'},
                {value: 'VD', text:'{{vm.vari[0].VD_MULTI_SELECT}}'}];
    }
    
}

export default ncReportsParetoController;