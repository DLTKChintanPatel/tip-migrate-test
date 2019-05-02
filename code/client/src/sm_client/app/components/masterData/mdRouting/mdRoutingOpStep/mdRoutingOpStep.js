// LINT_TAG 91261B92AC70D8B0805B4710D0AEA699926066B2C7D8AB006028A9DDC6E3F952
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

import 'angular-ui-sortable';

let mdRoutingOpStep = angular.module('mdroutingopstep', [
    'ui.router',
    'ui.bootstrap',
    massUpdateWorkOrder.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdrouting.mdroutingopstep', {
                //abstract: true,
                url: '/mdroutingopstep',
                template: '<mdroutingopstep></mdroutingopstep>'
            });
    })
.directive('mdroutingopstep', mdRoutingOpStepComponent)
.factory('mdroutingopstepservice', mdRoutingOpStepService.factory);
export default mdRoutingOpStep;