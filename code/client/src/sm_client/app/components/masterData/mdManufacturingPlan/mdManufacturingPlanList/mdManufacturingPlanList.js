'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import mdManufacturingPlanListComponent from './mdManufacturingPlanList.component';
import MdManufacturingPlanListService from './mdManufacturingPlanList.svc';

let mdManufacturingPlanList = angular.module('mdManufacturingPlanList', [
    'ui.router',
    'ui.bootstrap'
])
.config(($stateProvider, $urlRouterProvider)=> {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanlist', {
        url: '/mdmanufacturingplanlist',
        template: '<mdmanufacturingplanlist></mdmanufacturingplanlist>'
    });
})
.directive('mdmanufacturingplanlist', mdManufacturingPlanListComponent)
.factory('mdmanufacturingplanlistservice', MdManufacturingPlanListService.factory)

export default mdManufacturingPlanList;