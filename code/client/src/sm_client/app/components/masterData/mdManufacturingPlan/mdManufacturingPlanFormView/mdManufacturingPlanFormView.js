'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import mdManufacturingPlanFormViewComponent from './mdManufacturingPlanFormView.component';
import MdManufacturingPlanFormViewService from './mdManufacturingPlanFormView.svc';

let mdManufacturingPlanFormView = angular.module('mdManufacturingPlanFormView', [
    'ui.router',
    'ui.bootstrap'
])
.config(($stateProvider, $urlRouterProvider)=> {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanformview', {
        url: '/mdmanufacturingplanformview',
        template: '<mdmanufacturingplanformview></mdmanufacturingplanformview>'
    });
})
.directive('mdmanufacturingplanformview', mdManufacturingPlanFormViewComponent)
.factory('mdManufacturingPlanFormViewService', MdManufacturingPlanFormViewService.factory)

export default mdManufacturingPlanFormView;