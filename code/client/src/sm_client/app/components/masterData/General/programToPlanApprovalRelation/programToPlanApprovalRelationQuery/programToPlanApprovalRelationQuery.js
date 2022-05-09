// LINT_TAG C27DF2F24848D6171E2A67126E2172A877BF182B51F153EF304F928DE1ECA4D6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import programToPlanApprovalRelationQueryComponent from './programToPlanApprovalRelationQuery.component';
import programToPlanApprovalRelationQueryService from './programToPlanApprovalRelationQuery.svc';

let programToPlanApprovalRelationQuery = angular.module('programToPlanApprovalRelationQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.programtoplanapprovalrelation.programtoplanapprovalrelationquery', {
                url: '/programtoplanapprovalrelationquery',
                template: '<programtoplanapprovalrelationquery></programtoplanapprovalrelationquery>'
            });
    })
.directive('programtoplanapprovalrelationquery', programToPlanApprovalRelationQueryComponent)
.factory('programToPlanApprovalRelationQueryService', programToPlanApprovalRelationQueryService.factory);

export default programToPlanApprovalRelationQuery;