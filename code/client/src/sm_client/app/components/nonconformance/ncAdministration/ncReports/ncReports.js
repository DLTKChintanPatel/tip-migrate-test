// LINT_TAG 56F45D8F9479513B612265D2E6A7A63E621C291D6D44177FAF6C5F9DAE4EE40A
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