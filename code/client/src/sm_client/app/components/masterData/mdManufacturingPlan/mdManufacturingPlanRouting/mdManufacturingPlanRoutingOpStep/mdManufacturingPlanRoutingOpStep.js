// LINT_TAG 42DC11EBD9553CAF62798006CD58FDA2A3C5EADE0AF6819B0F448BC8BA44EA5C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdManufacturingPlanRoutingOpStepComponent from './mdManufacturingPlanRoutingOpStep.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
