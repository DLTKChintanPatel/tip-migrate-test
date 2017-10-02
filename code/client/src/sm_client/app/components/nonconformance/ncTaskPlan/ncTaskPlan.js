'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncTaskPlanComponent from './ncTaskPlan.component';
import ncTaskPlanService from './ncTaskPlan.svc';

let ncTaskPlan = angular.module('ncTaskPlan', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nctaskplan', {
                url: '/nctaskplan',
                params: { 
                    currentLetter : null,
                    fromState: null,
                    lineNumber : null,
                    recordIsViewOnly: null
                },
                template: '<nctaskplan></nctaskplan>'
            });
    })
.directive('nctaskplan', ncTaskPlanComponent)
.factory('ncTaskPlanService', ncTaskPlanService.factory);

export default ncTaskPlan;