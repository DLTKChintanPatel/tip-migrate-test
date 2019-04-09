// LINT_TAG 25512EA5E8774FF02527D19FE24A7340A3F1D4525CA54A02F0DA1C46EDFA256B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gageRRAnalysisComponent from './gageRRAnalysis.component';
import gageRRAnalysisService from './gageRRAnalysis.svc';
import 'angular-ui-sortable';
import gageRRAppraiser from './gageRRAppraiser/gageRRAppraiser';
import gageRRSummary from './gageRRSummary/gageRRSummary';
import gageRRChart from './gageRRChart/gageRRChart';
// 


let gageRRAnalysis = angular.module( 'gageRRAnalysis', [
    'ui.router',
    'ui.bootstrap',
    gageRRAppraiser.name,
    gageRRSummary.name,
    gageRRChart.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gagerr.gagerranalysis', {
                "abstract": true,
                "url":      '/gagerranalysis',
                "template": '<gagerranalysis></gagerranalysis>'
            } );
    } )
    .directive( 'gagerranalysis', gageRRAnalysisComponent )
    .factory( 'gageRRAnalysisService', gageRRAnalysisService.factory );
export default gageRRAnalysis;