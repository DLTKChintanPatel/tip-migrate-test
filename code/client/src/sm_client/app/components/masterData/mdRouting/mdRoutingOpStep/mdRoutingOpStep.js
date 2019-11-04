// LINT_TAG 1B44FE55DA3F06C8196813528E0CF66611315D6766FC1762BF11AFC98B40F689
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

import 'angular-ui-sortable';

let mdRoutingOpStep = angular.module('mdroutingopstep', [
    'ui.router',
    'ui.bootstrap',
    massUpdateWorkOrder.name,
    operationFindForm.name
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