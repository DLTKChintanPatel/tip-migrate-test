// LINT_TAG 4EE47DBE3674A51656255407A1E5BB5174D3DB44AE18CA09C4804C40F57D6F68
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riPriorityByProjectListComponent from './riPriorityByProjectList.component';
import riPriorityByProjectListService from './riPriorityByProjectList.svc';

let riPriorityByProjectList = angular.module('riPriorityByProjectList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybyproject.riprioritybyprojectlist', {
                url: '/riprioritybyprojectlist',
                template: '<riprioritybyprojectlist></riprioritybyprojectlist>'
            });
    })
.directive('riprioritybyprojectlist', riPriorityByProjectListComponent)
.factory('riPriorityByProjectListService', riPriorityByProjectListService.factory);

export default riPriorityByProjectList;