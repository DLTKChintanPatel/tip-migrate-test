// LINT_TAG 8A04C9DCEDCB8360BDAAF9E16E0BAC024BC64D735F0EB9D0E7EBD82A58B23633
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riPriorityByPartNumberListComponent from './riPriorityByPartNumberList.component';
import riPriorityByPartNumberListService from './riPriorityByPartNumberList.svc';

let riPriorityByPartNumberList = angular.module('riPriorityByPartNumberList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybypartnumber.riprioritybypartnumberlist', {
                url: '/riprioritybypartnumberlist',
                template: '<riprioritybypartnumberlist></riprioritybypartnumberlist>'
            });
    })
.directive('riprioritybypartnumberlist', riPriorityByPartNumberListComponent)
.factory('riPriorityByPartNumberListService', riPriorityByPartNumberListService.factory);

export default riPriorityByPartNumberList;