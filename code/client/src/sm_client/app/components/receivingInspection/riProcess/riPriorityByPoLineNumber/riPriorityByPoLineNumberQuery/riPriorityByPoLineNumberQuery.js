// LINT_TAG FABA228F0ACEF34FC84F182ECEA8425CDF640823D03A79AC419A8802D27D8FA4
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