'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import mdManufacturingPlanSpecificInstructionsComponent from './mdManufacturingPlanSpecificInstructions.component';
import MdManufacturingPlanSpecificInstructionsService from './mdManufacturingPlanSpecificInstructions.svc';

let mdManufacturingPlanSpecificInstructions = angular.module('mdManufacturingPlanSpecificInstructions', [
    'ui.router',
    'ui.bootstrap'
])
.config(($stateProvider, $urlRouterProvider)=> {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions', {
        url: '/mdmanufacturingplanspecificinstructions',
        template: '<mdmanufacturingplanspecificinstructions></mdmanufacturingplanspecificinstructions>'
    });
})
.directive('mdmanufacturingplanspecificinstructions', mdManufacturingPlanSpecificInstructionsComponent)
.factory('mdmanufacturingplanspecificinstructionsservice', MdManufacturingPlanSpecificInstructionsService.factory)

export default mdManufacturingPlanSpecificInstructions;