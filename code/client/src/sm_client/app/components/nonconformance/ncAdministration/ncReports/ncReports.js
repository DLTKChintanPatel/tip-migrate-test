// LINT_TAG 7F71DC5272CDAC205F9FC13409D793C62D06CD38F8C7298B9194F16E7AE94752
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
import ncReportsAging from './ncReportsAging/ncReportsAging';
import ncReportsHistory from './ncReportsHistory/ncReportsHistory';
import 'angular-ui-sortable';
import ncReportsListing from './ncReportsListing/ncReportsListing';

let ncReports = angular.module( 'app.ncreports', [
    'ui.router',
    'ui.bootstrap',
    ncReportsPareto.name,
    ncDailyActivityLog.name,
    ncNcToCaRelation.name,
    ncNcToChRelation.name,
    ncReportsAging.name,
    ncReportsHistory.name,
    ncReportsListing.name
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
