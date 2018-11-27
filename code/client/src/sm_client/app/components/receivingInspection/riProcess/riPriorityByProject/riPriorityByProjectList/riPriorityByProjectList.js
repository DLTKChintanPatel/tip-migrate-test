// LINT_TAG C6D237EE83EC3D1D17DCFE539AB3DDD72D3525745784B5053D6FC6CF21F391D7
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