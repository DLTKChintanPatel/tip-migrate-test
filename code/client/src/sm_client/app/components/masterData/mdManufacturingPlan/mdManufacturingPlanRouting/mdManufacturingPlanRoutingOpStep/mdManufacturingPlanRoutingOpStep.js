// LINT_TAG A75BF7E8DF7491A3EA57356B63F9301A97B97D6CED33A044E861F8F043F4EBBF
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
import operationFindForm from '../../../../common/operationFindForm/operationFindForm';

import 'angular-ui-sortable';

let mdManufacturingPlanRoutingOpStep = angular.module('mdManufacturingPlanRoutingOpStep', [
    'ui.router',
    'ui.bootstrap',
    operationFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingopstep', {
                "url":      '/mdmanufacturingplanroutingopstep',
                "template": '<mdmanufacturingplanroutingopstep></mdmanufacturingplanroutingopstep>'
            });
    })
    .directive('mdmanufacturingplanroutingopstep', mdManufacturingPlanRoutingOpStepComponent)
    .factory('mdManufacturingPlanRoutingOpStepService', mdManufacturingPlanRoutingOpStepService.factory);
export default mdManufacturingPlanRoutingOpStep;
