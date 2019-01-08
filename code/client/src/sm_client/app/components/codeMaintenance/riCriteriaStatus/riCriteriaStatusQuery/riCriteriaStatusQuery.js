// LINT_TAG 2E45372F97871100B0868EC081B437ADA2579769E4D97C440397237EB74B5A43
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riCriteriaStatusQueryComponent from './riCriteriaStatusQuery.component';
import riCriteriaStatusQueryService from './riCriteriaStatusQuery.svc';

let riCriteriaStatusQuery = angular.module('riCriteriaStatusQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.ricriteriastatus.ricriteriastatusquery', {
                url: '/ricriteriastatusquery',
                template: '<ricriteriastatusquery></ricriteriastatusquery>'
            });
    })
.directive('ricriteriastatusquery', riCriteriaStatusQueryComponent)
.factory('riCriteriaStatusQueryService', riCriteriaStatusQueryService.factory);

export default riCriteriaStatusQuery;