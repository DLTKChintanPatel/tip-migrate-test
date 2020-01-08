// LINT_TAG 23732CC6B9960B6B7E007BCEF982B88F7FC75061878F2C26BC5C28C5C56F058C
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
import workCenterFind from '../../../../common/workCenterFind/workCenterFind';
import departmentFindForm from '../../../../common/departmentFindForm/departmentFindForm';

import 'angular-ui-sortable';

let mdManufacturingPlanRoutingOpStep = angular.module('mdManufacturingPlanRoutingOpStep', [
    'ui.router',
    'ui.bootstrap',
    operationFindForm.name,
    workCenterFind.name,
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
