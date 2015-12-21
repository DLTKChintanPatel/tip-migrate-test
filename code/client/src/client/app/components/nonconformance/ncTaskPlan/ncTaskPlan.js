'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncTaskPlanComponent from './ncTaskPlan.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import NCTaskPlanService from './ncTaskPlan.svc'
let ncTaskPlanModule = angular.module('ncTaskPlan', [
	'ui.router', 'ui.bootstrap', NCTaskPlanService.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nctaskplan', {
                url: '/nctaskplan',
                template: '<nctaskplan></nctaskplan>',
                params: {
                    ncNumber: '1235',
                    ncStatus: 'WCL', 
                    dispositionCode: 'RWK',
                    dispositionCauseDescription: 'Rework to Description',
                    allowEditKeyTaskData: 'T'
                }
            });
    })
.directive('nctaskplan', ncTaskPlanComponent);

export default ncTaskPlanModule;

