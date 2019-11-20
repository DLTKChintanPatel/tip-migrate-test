// LINT_TAG 2F5571D67C5A3C8FA95EBEF2E6123BFC2203904B558F19F04A7ACD6DB09F0BA9
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdRoutingOpStepComponent from './mdRoutingOpStep.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import mdRoutingOpStepService from './mdRoutingOpStep.svc';
import massUpdateWorkOrder from './massUpdateWorkOrder/massUpdateWorkOrder';
import operationFindForm from '../../../common/operationFindForm/operationFindForm';
import workCenterFindForm from '../../../common/workCenterFindForm/workCenterFindForm';
import departmentFindForm from '../../../common/departmentFindForm/departmentFindForm';

import 'angular-ui-sortable';

let mdRoutingOpStep = angular.module('mdroutingopstep', [
    'ui.router',
    'ui.bootstrap',
    massUpdateWorkOrder.name,
    operationFindForm.name,
    workCenterFindForm.name,
    departmentFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdrouting.mdroutingopstep', {
                //abstract: true,
                "url":      '/mdroutingopstep',
                "template": '<mdroutingopstep></mdroutingopstep>'
            });
    })
    .directive('mdroutingopstep', mdRoutingOpStepComponent)
    .factory('mdroutingopstepservice', mdRoutingOpStepService.factory);
export default mdRoutingOpStep;