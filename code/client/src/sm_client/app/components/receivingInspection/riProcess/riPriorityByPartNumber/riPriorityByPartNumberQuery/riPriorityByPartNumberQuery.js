// LINT_TAG FC8299DBE4F3865EAE51CE173CE64046BA2A2281957587E1AC033B5C64C5F808
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riPriorityByPartNumberQueryComponent from './riPriorityByPartNumberQuery.component';
import riPriorityByPartNumberQueryService from './riPriorityByPartNumberQuery.svc';

let riPriorityByPartNumberQuery = angular.module('riPriorityByPartNumberQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybypartnumber.riprioritybypartnumberquery', {
                url: '/riprioritybypartnumberquery',
                template: '<riprioritybypartnumberquery></riprioritybypartnumberquery>'
            });
    })
.directive('riprioritybypartnumberquery', riPriorityByPartNumberQueryComponent)
.factory('riPriorityByPartNumberQueryService', riPriorityByPartNumberQueryService.factory);

export default riPriorityByPartNumberQuery;