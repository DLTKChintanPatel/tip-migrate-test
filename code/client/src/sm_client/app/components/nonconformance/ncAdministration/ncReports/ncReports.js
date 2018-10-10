// LINT_TAG BCD80EB2AEB351EA0464D97311C1A71C24F4CD090D59D29E08B53812BA335F14
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncReportsComponent from './ncReports.component.js';
import ncReportsDomain from './ncReports.domain';
import ncReportsService from './ncReports.svc';
import ncReportsPareto from './ncReportsPareto/ncReportsPareto'
import ncDailyActivityLog from './ncDailyActivityLog/ncDailyActivityLog'
import 'angular-ui-sortable';

let ncReports = angular.module( 'app.ncreports', [
    'ui.router',
    'ui.bootstrap',  
    ncReportsPareto.name,  
    ncDailyActivityLog.name  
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