// LINT_TAG BC3A910C7B318BDDD92CCC23A959CC425FBDD24E42A849AEF447619C5B869D68
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncProcessReportTypeBodyComponent from './ncProcessReportTypeBody.component';
import ncProcessReportTypeBodyService from './ncProcessReportTypeBody.svc';

let ncprocessreporttypebody = angular.module( 'ncprocessreporttypebody', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncprocessreporttype.ncprocessreporttypebody', {
                //"abstract": true,
                "url":      '/ncprocessreporttypebody',
                "template": '<ncprocessreporttypebody></ncprocessreporttypebody>'
            } );
    } )
    .directive( 'ncprocessreporttypebody', ncProcessReportTypeBodyComponent )
    .factory( 'ncProcessReportTypeBodyService', ncProcessReportTypeBodyService.factory );
export default ncprocessreporttypebody;