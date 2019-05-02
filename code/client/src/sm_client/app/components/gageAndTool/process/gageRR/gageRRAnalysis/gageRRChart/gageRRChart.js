// LINT_TAG 4F2F1EEC0ED3C6C34767E0C40214497773BD565D234F81FA691F3C08EA521525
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