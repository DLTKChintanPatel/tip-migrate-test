// LINT_TAG 1DA986D3269DDC4731B0C7649449CFED8676396F0363198838CB8794F12F0D6C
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