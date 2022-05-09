// LINT_TAG C27DF2F24848D6171E2A67126E2172A877BF182B51F153EF304F928DE1ECA4D6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import planningApprovalTypeQueryComponent from './planningApprovalTypeQuery.component';
import planningApprovalTypeQueryService from './planningApprovalTypeQuery.svc';

let planningApprovalTypeQuery = angular.module('planningApprovalTypeQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.planningapprovaltype.planningapprovaltypequery', {
            url: '/planningapprovaltypequery',
            template: '<planningapprovaltypequery></planningapprovaltypequery>'
        });
})
.directive('planningapprovaltypequery', planningApprovalTypeQueryComponent)
.factory('planningApprovalTypeQueryService', planningApprovalTypeQueryService.factory);

export default planningApprovalTypeQuery;