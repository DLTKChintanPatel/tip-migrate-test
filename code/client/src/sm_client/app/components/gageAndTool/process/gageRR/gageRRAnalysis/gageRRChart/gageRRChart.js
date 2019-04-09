// LINT_TAG 116219C1313743FBCB21F4E2DD416144E90DE819BD4DF527AEEAAD9E7AEFEBC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gageRRChartComponent from './gageRRChart.component';
import gageRRChartService from './gageRRChart.svc';
import 'angular-ui-sortable';

let gageRRChart = angular.module( 'gageRRChart', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gagerr.gagerranalysis.gagerrchart', {
                "abstract": false,
                "url":      '/gagerrchart',
                "template": '<gagerrchart></gagerrchart>'
            } );
    } )
    .directive( 'gagerrchart', gageRRChartComponent )
    .factory( 'gageRRChartService', gageRRChartService.factory );
export default gageRRChart;