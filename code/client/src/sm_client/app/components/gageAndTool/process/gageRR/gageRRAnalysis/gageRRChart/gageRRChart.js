// LINT_TAG E7350353A0C24EDDBB9D8D4910374002E5BAC7E75A90A007DB1DC595D28C112C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gageRRChartComponent from './gageRRChart.component.js';
import gageRRChartService from './gageRRChart.svc.js';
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
    .factory( 'gagerrchartservice', gageRRChartService.factory );
export default gageRRChart;