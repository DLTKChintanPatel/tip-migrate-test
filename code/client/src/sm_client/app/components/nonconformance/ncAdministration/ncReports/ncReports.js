// LINT_TAG A6951FFE190DE2CA3C0C80F7A1E1953B06FDC74D5039C4E6A5CA2011361A9825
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
import ncWorkOrderSpecificRouter from './ncWorkOrderSpecificRouter/ncWorkOrderSpecificRouter';
let ncReports = angular.module( 'app.ncreports', [
    'ui.router',
    'ui.bootstrap',
    ncReportsPareto.name,
    ncDailyActivityLog.name,
    ncNcToCaRelation.name,
    ncNcToChRelation.name,
    ncReportsAging.name,
    ncReportsHistory.name,
    ncReportsListing.name,
    ncWorkOrderSpecificRouter.name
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
