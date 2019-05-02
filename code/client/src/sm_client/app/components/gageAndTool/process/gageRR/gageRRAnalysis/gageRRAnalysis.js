// LINT_TAG 1BF803FAABC110A0A1898BDB5AD09EE6B66E5B261FEE141970285166A76EAA85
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