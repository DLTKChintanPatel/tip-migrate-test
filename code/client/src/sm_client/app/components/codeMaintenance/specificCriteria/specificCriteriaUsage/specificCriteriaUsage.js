'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import specificCriteriaUsageComponent from './specificCriteriaUsage.component';
import specificCriteriaUsageService from './specificCriteriaUsage.svc';

let specificCriteriaUsage = angular.module('specificCriteriaUsage', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.specificcriteria.specificcriteriausage', {
                url: '/specificcriteriausage',
                template: '<specificcriteriausage></specificcriteriausage>'
            });
    })
.directive('specificcriteriausage', specificCriteriaUsageComponent)
.factory('specificCriteriaUsageService', specificCriteriaUsageService.factory);

export default specificCriteriaUsage;