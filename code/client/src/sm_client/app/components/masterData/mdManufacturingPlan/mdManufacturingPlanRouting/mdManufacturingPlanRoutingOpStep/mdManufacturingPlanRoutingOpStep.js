// LINT_TAG 4A99C8417D932296173A746FEB9AED944CA16EDC1DFCDED050D2EF8FEF71060B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdManufacturingPlanRoutingOpStepComponent from './mdManufacturingPlanRoutingOpStep.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import mdManufacturingPlanRoutingOpStepService from './mdManufacturingPlanRoutingOpStep.svc';
import massUpdateWorkOrder from './../../../mdRouting/mdRoutingOpStep/massUpdateWorkOrder/massUpdateWorkOrder';

import 'angular-ui-sortable';

let mdManufacturingPlanRoutingOpStep = angular.module('mdManufacturingPlanRoutingOpStep', [
    'ui.router',
    'ui.bootstrap',
    massUpdateWorkOrder.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingopstep', {
                url: '/mdmanufacturingplanroutingopstep',
                template: '<mdmanufacturingplanroutingopstep></mdmanufacturingplanroutingopstep>'
            });
    })
.directive('mdmanufacturingplanroutingopstep', mdManufacturingPlanRoutingOpStepComponent)
.factory('mdManufacturingPlanRoutingOpStepService', mdManufacturingPlanRoutingOpStepService.factory);
export default mdManufacturingPlanRoutingOpStep;