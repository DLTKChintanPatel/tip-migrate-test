// LINT_TAG 7BD3608A72121DEC3CC0EFFFC78940335277051DC2499C7D2B3DF6B8F9FFE13F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riPriorityByPoLineNumberListComponent from './riPriorityByPoLineNumberList.component';
import riPriorityByPoLineNumberListService from './riPriorityByPoLineNumberList.svc';

let riPriorityByPoLineNumberList = angular.module('riPriorityByPoLineNumberList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybypolinenumber.riprioritybypolinenumberlist', {
                url: '/riprioritybypolinenumberlist',
                template: '<riprioritybypolinenumberlist></riprioritybypolinenumberlist>'
            });
    })
.directive('riprioritybypolinenumberlist', riPriorityByPoLineNumberListComponent)
.factory('riPriorityByPoLineNumberListService', riPriorityByPoLineNumberListService.factory);

export default riPriorityByPoLineNumberList;