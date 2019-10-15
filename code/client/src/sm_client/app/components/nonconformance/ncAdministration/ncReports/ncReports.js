// LINT_TAG E245B66F136EA04602C4ADB25D9C6E3A72F9CB7B94E8965E55A6FBC1B500F732
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncReportsComponent from './ncReports.component.js';
import ncReportsDomain from './ncReports.domain';
import ncReportsService from './ncReports.svc';
import ncReportsPareto from './ncReportsPareto/ncReportsPareto';
import ncDailyActivityLog from './ncDailyActivityLog/ncDailyActivityLog';
import ncNcToCaRelation from './ncNcToCaRelation/ncNcToCaRelation';
import 'angular-ui-sortable';

let ncReports = angular.module( 'app.ncreports', [
    'ui.router',
    'ui.bootstrap',
    ncReportsPareto.name,
    ncDailyActivityLog.name,
    ncNcToCaRelation.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncreports', {
                "abstract": true,
                "url":      '/ncreports',
                "template": '<ncreports></ncreports>'
            } );
    } )
    .directive( 'ncreports', ncReportsComponent )
    .factory( 'ncreportsdomain', ncReportsDomain.factory )
    .factory( 'ncreportsservice', ncReportsService.factory );
export default ncReports;