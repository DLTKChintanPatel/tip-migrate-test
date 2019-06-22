// LINT_TAG D2B944745B9FE5C65FA659CABA411A64BD07B3C3C462ECBEA7A000968B478952
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import LoginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';
import ncTaskPlanService from './ncTaskPlan.svc';
import ncTaskPlanComponent from './ncTaskPlan.component';



let ncTaskPlan = angular.module('ncTaskPlan', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'zoommemoform', 'loginidfindform'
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