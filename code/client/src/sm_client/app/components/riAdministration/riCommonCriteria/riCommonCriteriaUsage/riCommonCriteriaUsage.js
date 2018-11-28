// LINT_TAG 14205B36F056057DBBE1B29F03440A4F84DB742EEF575834729AD0FEB3AF81CB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import riCommonCriteriaUsageComponent from './riCommonCriteriaUsage.component';
import riCommonCriteriaUsageService from './riCommonCriteriaUsage.svc';

let riCommonCriteriaUsage = angular.module('riCommonCriteriaUsage', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ricommoncriteria.ricommoncriteriausage', {
                url: '/ricommoncriteriausage',
                template: '<ricommoncriteriausage></ricommoncriteriausage>'
            });
    })
.directive('ricommoncriteriausage', riCommonCriteriaUsageComponent)
.factory('riCommonCriteriaUsageService', riCommonCriteriaUsageService.factory);

export default riCommonCriteriaUsage;