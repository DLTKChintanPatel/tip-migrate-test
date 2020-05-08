// LINT_TAG FA656FE08C8F561E114735C7FD773AA75CC9FFCADE70B90C12BF9B634C54D156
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