// LINT_TAG 8791718D44E29DEF8A475B92A21A022BC2A107616DCF7926B07BE791C3B99ED
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riPriorityByPoLineNumberQueryComponent from './riPriorityByPoLineNumberQuery.component';
import riPriorityByPoLineNumberQueryService from './riPriorityByPoLineNumberQuery.svc';

let riPriorityByPoLineNumberQuery = angular.module('riPriorityByPoLineNumberQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybypolinenumber.riprioritybypolinenumberquery', {
                url: '/riprioritybypolinenumberquery',
                template: '<riprioritybypolinenumberquery></riprioritybypolinenumberquery>'
            });
    })
.directive('riprioritybypolinenumberquery', riPriorityByPoLineNumberQueryComponent)
.factory('riPriorityByPoLineNumberQueryService', riPriorityByPoLineNumberQueryService.factory);

export default riPriorityByPoLineNumberQuery;