// LINT_TAG 60913812E742F39E64E8BF271CBBAF0E05DC874E90C1BDF34F789DF65343A7CB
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