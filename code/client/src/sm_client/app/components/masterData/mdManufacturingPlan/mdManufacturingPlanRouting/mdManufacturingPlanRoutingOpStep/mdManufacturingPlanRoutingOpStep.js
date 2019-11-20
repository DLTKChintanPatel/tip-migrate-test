// LINT_TAG 7BB7FF9B0CC987B22CC97208006743DB0500A1ACE619DECE3078084F0682479D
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
import workCenterFindForm from '../../../../common/workCenterFindForm/workCenterFindForm';
import departmentFindForm from '../../../../common/departmentFindForm/departmentFindForm';

import 'angular-ui-sortable';

let mdManufacturingPlanRoutingOpStep = angular.module('mdManufacturingPlanRoutingOpStep', [
    'ui.router',
    'ui.bootstrap',
    operationFindForm.name,
    workCenterFindForm.name,
    departmentFindForm.name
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
