// LINT_TAG BF187541EF002D19BFECAEEF32C3CFC2C546C8C0B978586D9CAEB4515E90446B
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