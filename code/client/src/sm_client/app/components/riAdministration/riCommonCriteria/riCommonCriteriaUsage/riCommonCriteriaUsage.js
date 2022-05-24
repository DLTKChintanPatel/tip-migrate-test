// LINT_TAG B5995C929A905E95BE2EE1815F84D19535D44221093A2EC23D7C04E511A39BBD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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