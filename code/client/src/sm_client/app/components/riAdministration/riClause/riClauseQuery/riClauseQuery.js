// LINT_TAG 891D5D90B4C25C6AAAC824F4FB7662FC4C0F676A3AD59728F4BCF72B8A9687BE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riClauseQueryComponent from './riClauseQuery.component';
import riClauseQueryService from './riClauseQuery.svc';

let riClauseQuery = angular.module('riClauseQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riclause.riclausequery', {
                url: '/riclausequery',
                template: '<riclausequery></riclausequery>'
            });
    })
.directive('riclausequery', riClauseQueryComponent)
.factory('riClauseQueryService', riClauseQueryService.factory);

export default riClauseQuery;