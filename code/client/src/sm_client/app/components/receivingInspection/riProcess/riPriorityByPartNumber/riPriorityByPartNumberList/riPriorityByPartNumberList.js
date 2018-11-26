// LINT_TAG B16E6C3EE4DBC9736FFF0B931112D2569AB8DD6095AF0DFC9B9F84846149F9DF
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