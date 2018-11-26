// LINT_TAG 671CDD14438806BDDF450B696FBC3A4E6DA34DB4CFB4B61E9B4FE0EE61BD8EAA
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