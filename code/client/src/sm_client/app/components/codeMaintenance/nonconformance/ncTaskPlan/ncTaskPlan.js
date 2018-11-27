// LINT_TAG 6B3EAFE1C76D3B07D7A6E8F073EE18BE6C85CBCC2EA6EBE3A3BD077FAD5B1A36
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import ncTaskPlanService from './ncTaskPlan.svc';
import ncTaskPlanComponent from './ncTaskPlan.component';



let ncTaskPlan = angular.module('ncTaskPlan', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'zoommemoform'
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