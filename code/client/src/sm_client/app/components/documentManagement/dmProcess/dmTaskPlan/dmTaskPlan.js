// LINT_TAG 5C608DAABAA2261E7044BD149F5CA49B620527A553BDC8C0296442C49DC45EA7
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
                    recordIsViewOnly: null
                },
                template: '<dmtaskplan></dmtaskplan>'
            });
    })
.directive('dmtaskplan', dmTaskPlanComponent)
.factory('dmTaskPlanService', dmTaskPlanService.factory);

export default dmTaskPlan;
