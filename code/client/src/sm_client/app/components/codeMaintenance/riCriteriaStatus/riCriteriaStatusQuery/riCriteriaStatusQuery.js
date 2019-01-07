// LINT_TAG 6922F8CADAD6B03F075E1477792ACCC95248B683C15341FBB943BB14406C44EB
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