// LINT_TAG 9DA5CE1F55A037F87A7DFCCD61F9E0F9676F8834EE5E89924776722E800038BC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riCriteriaStatusListComponent from './riCriteriaStatusList.component';
import riCriteriaStatusListService from './riCriteriaStatusList.svc';

let riCriteriaStatusList = angular.module('riCriteriaStatusList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.ricriteriastatus.ricriteriastatuslist', {
                url: '/ricriteriastatuslist',
                template: '<ricriteriastatuslist></ricriteriastatuslist>'
            });
    })
.directive('ricriteriastatuslist', riCriteriaStatusListComponent)
.factory('riCriteriaStatusListService', riCriteriaStatusListService.factory);

export default riCriteriaStatusList;