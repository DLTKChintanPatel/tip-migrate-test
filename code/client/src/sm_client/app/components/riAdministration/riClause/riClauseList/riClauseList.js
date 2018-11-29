// LINT_TAG 83471454D7416F716FFB64A8C3EC7195B0924591FC0F626449ACE4EF7585CFC4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riClauseListComponent from './riClauseList.component';
import riClauseListService from './riClauseList.svc';

let riClauseList = angular.module('riClauseList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riclause.riclauselist', {
                url: '/riclauselist',
                template: '<riclauselist></riclauselist>'
            });
    })
.directive('riclauselist', riClauseListComponent)
.factory('riClauseListService', riClauseListService.factory);

export default riClauseList;