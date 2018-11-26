// LINT_TAG F9BED00905F73C28BA3F73D2C111A111072FBBBAF9E3045582DA8C20BC20BBD3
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