// LINT_TAG EC0BE19E6E9E2237F3BF0DB2713EFF4CB7E912B4E0E64D1F42E3EB124BFCC19F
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
