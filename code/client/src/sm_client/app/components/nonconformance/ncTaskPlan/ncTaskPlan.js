// LINT_TAG A5CBC44FCBE0060060C76E5519ED13E9FF5FDE9C032BA487908D43252D3F431F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import ncTaskPlanService from './ncTaskPlan.svc';
import ncTaskPlanComponent from './ncTaskPlan.component';

let ncTaskPlan = angular.module('ncTaskPlan', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nctaskplan', {
                "url":    '/nctaskplan',
                "params": {
                    "currentLetter":    null,
                    "fromState":        null,
                    "lineNumber":       null,
                    "recordIsViewOnly": null,
                    "currentNumber":    null,
                    "currentDisp":      null,
                },
                "template": '<nctaskplan></nctaskplan>'
            });
    })
    .directive('nctaskplan', ncTaskPlanComponent)
    .factory('ncTaskPlanService', ncTaskPlanService.factory);

export default ncTaskPlan;