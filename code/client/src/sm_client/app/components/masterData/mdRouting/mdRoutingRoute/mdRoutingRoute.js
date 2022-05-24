'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdRoutingRouteComponent from './mdRoutingRoute.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import mdRoutingRouteService from './mdRoutingRoute.svc';

import 'angular-ui-sortable';

let mdRoutingRoute = angular.module('mdroutingroute', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdrouting.mdroutingroute', {
                //abstract: true,
                url: '/mdroutingroute',
                template: '<mdroutingroute></mdroutingroute>'
            });
    })
.directive('mdroutingroute', mdRoutingRouteComponent)
.factory('mdroutingrouteservice', mdRoutingRouteService.factory);
export default mdRoutingRoute;