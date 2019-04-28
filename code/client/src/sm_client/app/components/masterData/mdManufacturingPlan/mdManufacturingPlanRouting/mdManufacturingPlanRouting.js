'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdManufacturingPlanRoutingComponent from './mdManufacturingPlanRouting.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import mdManufacturingPlanRoutingService from './mdManufacturingPlanRouting.svc';
import mdManufacturingPlanRoutingDomain from './mdManufacturingPlanRouting.domain';
import mdManufacturingPlanRoutingRoute from './mdManufacturingPlanRoutingRoute/mdManufacturingPlanRoutingRoute';
import mdManufacturingPlanRoutingOpStep from './mdManufacturingPlanRoutingOpStep/mdManufacturingPlanRoutingOpStep';

import 'angular-ui-sortable';

let mdManufacturingPlanRouting = angular.module('mdManufacturingPlanRouting', [
    'ui.router',
    'ui.bootstrap',
    mdManufacturingPlanRoutingRoute.name,
    mdManufacturingPlanRoutingOpStep.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting', {
                abstract: true,
                url: '/mdmanufacturingplanrouting',
                template: '<mdmanufacturingplanrouting></mdmanufacturingplanrouting>'
            });
    })
.directive('mdmanufacturingplanrouting', mdManufacturingPlanRoutingComponent)
.factory('mdManufacturingPlanRoutingDomain', mdManufacturingPlanRoutingDomain.factory)
.factory('mdManufacturingPlanRoutingService', mdManufacturingPlanRoutingService.factory);
export default mdManufacturingPlanRouting;