'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdManufacturingPlanRoutingRouteComponent from './mdManufacturingPlanRoutingRoute.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import mdManufacturingPlanRoutingRouteService from './mdManufacturingPlanRoutingRoute.svc';

import 'angular-ui-sortable';

let mdManufacturingPlanRoutingRoute = angular.module('mdManufacturingPlanRoutingRoute', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingroute', {
                url: '/mdmanufacturingplanroutingroute',
                template: '<mdmanufacturingplanroutingroute></mdmanufacturingplanroutingroute>'
            });
    })
.directive('mdmanufacturingplanroutingroute', mdManufacturingPlanRoutingRouteComponent)
.factory('mdManufacturingPlanRoutingRouteService', mdManufacturingPlanRoutingRouteService.factory);
export default mdManufacturingPlanRoutingRoute;