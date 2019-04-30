// LINT_TAG CF36D046CEB7763F1842FCA06C6E87AD1C6EE6812870E4D50845A79FD7FD0FD8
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

import 'angular-ui-sortable';

let mdManufacturingPlanRoutingOpStep = angular.module('mdManufacturingPlanRoutingOpStep', [
    'ui.router',
    'ui.bootstrap'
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
