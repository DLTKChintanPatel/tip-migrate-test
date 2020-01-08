// LINT_TAG 7F21AC603499D9ABF3058FEC0840F631B1D3CA9D0490722C08C90BDF06E1E3B6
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
import workCenterFind from '../../../common/workCenterFind/workCenterFind';
import departmentFindForm from '../../../common/departmentFindForm/departmentFindForm';

import 'angular-ui-sortable';

let mdRoutingOpStep = angular.module('mdroutingopstep', [
    'ui.router',
    'ui.bootstrap',
    massUpdateWorkOrder.name,
    operationFindForm.name,
    workCenterFind.name,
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