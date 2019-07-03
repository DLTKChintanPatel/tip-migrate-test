// LINT_TAG F9FDA393A2403B00E750FBB1BD746A2FF6612C9F73A6956B1F0F06B8D45D3E42
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
                    "recordIsViewOnly": null
                },
                "template": '<nctaskplan></nctaskplan>'
            });
    })
    .directive('nctaskplan', ncTaskPlanComponent)
    .factory('ncTaskPlanService', ncTaskPlanService.factory);

export default ncTaskPlan;