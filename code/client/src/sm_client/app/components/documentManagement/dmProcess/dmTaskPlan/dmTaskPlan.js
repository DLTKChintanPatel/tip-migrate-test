// LINT_TAG DDAFB90F60F1E2D3A6899FD324ABD2D1A68754B4920C59C0E3EBFCC4F8C6E114
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ZoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';
import LoginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import dmTaskPlanService from './dmTaskPlan.svc';
import dmTaskPlanComponent from './dmTaskPlan.component';



let dmTaskPlan = angular.module('dmTaskPlan', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'zoommemoform', 'loginidfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmprocess.dmtaskplan', {
                url: '/dmtaskplan',
                params: { 
                    currentLetter : null,
                    fromState: null,
                    lineNumber : null,
                    recordIsViewOnly: false
                },
                template: '<dmtaskplan></dmtaskplan>'
            });
    })
.directive('dmtaskplan', dmTaskPlanComponent)
.factory('dmTaskPlanService', dmTaskPlanService.factory);

export default dmTaskPlan;
