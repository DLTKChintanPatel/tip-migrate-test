// LINT_TAG D17254092B54CA38A5395694FA011B77EC2303F261A014E35CD9EEC70F3BD944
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
                    "currentNumber":    null
                },
                "template": '<nctaskplan></nctaskplan>'
            });
    })
    .directive('nctaskplan', ncTaskPlanComponent)
    .factory('ncTaskPlanService', ncTaskPlanService.factory);

export default ncTaskPlan;