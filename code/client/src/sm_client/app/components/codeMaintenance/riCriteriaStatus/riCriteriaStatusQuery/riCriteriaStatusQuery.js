// LINT_TAG 7FFC60B4422F0EEA1DD90FC0C570EB44D37B210761C72B4C479B9F3676F8F8B7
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