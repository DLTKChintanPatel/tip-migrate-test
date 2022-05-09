// LINT_TAG 195B9C2656CEB0AEDE28CAB0AED7C49A45CA9C68C2096D9C2416197C6C394F54
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import riSpecificCriteriaUsageComponent from './riSpecificCriteriaUsage.component';
import riSpecificCriteriaUsageService from './riSpecificCriteriaUsage.svc';

let riSpecificCriteriaUsage = angular.module('rispecificCriteriaUsage', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rispecificcriteria.rispecificcriteriausage', {
                url: '/rispecificcriteriausage',
                template: '<rispecificcriteriausage></rispecificcriteriausage>'
            });
    })
.directive('rispecificcriteriausage', riSpecificCriteriaUsageComponent)
.factory('riSpecificCriteriaUsageService', riSpecificCriteriaUsageService.factory);

export default riSpecificCriteriaUsage;