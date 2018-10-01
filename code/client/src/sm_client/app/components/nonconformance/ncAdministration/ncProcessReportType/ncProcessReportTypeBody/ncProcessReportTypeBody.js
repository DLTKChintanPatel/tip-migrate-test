// LINT_TAG E97174089751DEA32DCDED8601CF7BC3A854E8A49493E1600FB97F80958A97D6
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