// LINT_TAG CF97414415ED8AA902D2277954FD5C4E2494FEB8CF3A0664A88AC2236D0180C7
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