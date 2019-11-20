// LINT_TAG 7A8E63C43FD3C4B7421F8CDC9D080A563F4B106DB2748BF8B3D2020C6AA411F9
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