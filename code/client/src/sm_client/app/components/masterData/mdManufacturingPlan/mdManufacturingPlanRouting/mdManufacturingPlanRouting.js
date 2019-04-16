'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import mdManufacturingPlanRoutingComponent from './mdManufacturingPlanRouting.component';
import MdManufacturingPlanRoutingService from './mdManufacturingPlanRouting.svc';

let mdManufacturingPlanRouting = angular.module('mdManufacturingPlanRouting', [
    'ui.router',
    'ui.bootstrap'
])
.config(($stateProvider, $urlRouterProvider)=> {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting', {
        url: '/mdmanufacturingplanrouting',
        template: '<mdmanufacturingplanrouting></mdmanufacturingplanrouting>'
    });
})
.directive('mdmanufacturingplanrouting', mdManufacturingPlanRoutingComponent)
.factory('mdmanufacturingplanroutingservice', MdManufacturingPlanRoutingService.factory)

export default mdManufacturingPlanRouting;