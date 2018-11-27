// LINT_TAG 1711676999D65EE38846E30FDB6D04F2174A68A0C2E3A416CF5ABCDE0668183E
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