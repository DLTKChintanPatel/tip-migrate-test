'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import mdManufacturingPlanApprovalComponent from './mdManufacturingPlanApproval.component';
import MdManufacturingPlanApprovalService from './mdManufacturingPlanApproval.svc';

let mdManufacturingPlanApproval = angular.module('mdManufacturingPlanApproval', [
    'ui.router',
    'ui.bootstrap'
])
.config(($stateProvider, $urlRouterProvider)=> {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanapproval', {
        url: '/mdmanufacturingplanapproval',
        template: '<mdmanufacturingplanapproval></mdmanufacturingplanapproval>'
    });
})
.directive('mdmanufacturingplanapproval', mdManufacturingPlanApprovalComponent)
.factory('mdmanufacturingplanapprovalservice', MdManufacturingPlanApprovalService.factory)

export default mdManufacturingPlanApproval;