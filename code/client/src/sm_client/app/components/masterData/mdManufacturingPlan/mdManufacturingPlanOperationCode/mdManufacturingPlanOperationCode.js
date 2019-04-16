'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import mdManufacturingPlanOperationCodeComponent from './mdManufacturingPlanOperationCode.component';
import MdManufacturingPlanOperationCodeService from './mdManufacturingPlanOperationCode.svc';

let mdManufacturingPlanOperationCode = angular.module('mdManufacturingPlanOperationCode', [
    'ui.router',
    'ui.bootstrap'
])
.config(($stateProvider, $urlRouterProvider)=> {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode', {
        url: '/mdmanufacturingplanoperationcode',
        template: '<mdmanufacturingplanoperationcode></mdmanufacturingplanoperationcode>'
    });
})
.directive('mdmanufacturingplanoperationcode', mdManufacturingPlanOperationCodeComponent)
.factory('mdmanufacturingplanoperationcodeservice', MdManufacturingPlanOperationCodeService.factory)

export default mdManufacturingPlanOperationCode;