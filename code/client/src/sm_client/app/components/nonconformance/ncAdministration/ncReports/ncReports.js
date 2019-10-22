// LINT_TAG DB68272288E87B196524F19F61D3B568F696D9D66A1058233B228D22635EBA6A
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
import ncNcToChRelation from './ncNcToChRelation/ncNcToChRelation';
import ncReportsAging from './ncReportsAging/ncReportsAging'
import ncReportsHistory from './ncReportsHistory/ncReportsHistory';
import 'angular-ui-sortable';

let ncReports = angular.module( 'app.ncreports', [
    'ui.router',
    'ui.bootstrap',
    ncReportsPareto.name,
    ncDailyActivityLog.name,
    ncNcToCaRelation.name,
    ncNcToChRelation.name,
    ncReportsAging.name,
    ncReportsHistory.name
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
