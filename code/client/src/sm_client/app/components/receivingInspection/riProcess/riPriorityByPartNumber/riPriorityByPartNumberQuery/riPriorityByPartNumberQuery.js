// LINT_TAG 1E4497BC9657161D378D73F381110D23388150D7F814887898651BC32765CA63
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