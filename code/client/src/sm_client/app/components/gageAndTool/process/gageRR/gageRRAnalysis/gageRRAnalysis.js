// LINT_TAG 8F1CD4680CF11FA3BAA5A54688AC97976CEA135B5781DD0250CE9ECFF80CBFA1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gageRRAnalysisComponent from './gageRRAnalysis.component.js';
import gageRRAnalysisService from './gageRRAnalysis.svc.js';
import 'angular-ui-sortable';
import gageRRAppraiser from './gageRRAppraiser/gageRRAppraiser.js';
import gageRRSummary from './gageRRSummary/gageRRSummary.js';
import gageRRChart from './gageRRChart/gageRRChart.js';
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
                "url":      '/gagerranalysis',
                "template": '<gagerranalysis></gagerranalysis>'
            } );
    } )
    .directive( 'gagerranalysis', gageRRAnalysisComponent )
    .factory( 'gagerranalysisservice', gageRRAnalysisService.factory );
export default gageRRAnalysis;