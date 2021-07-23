// LINT_TAG 9DA184E31A8321F49DA05B0EED0F840A078A6CF32B949A4E26F1626FA94E686B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import charManagementListComponent from './charManagementList.component';
import charManagementListService from './charManagementList.svc';

let charManagementList = angular.module('charManagementList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.charmanagement.charmanagementlist', {
                "url":      '/charmanagementlist',
                "template": '<charmanagementlist></charmanagementlist>'
            });
    })
    .directive('charmanagementlist', charManagementListComponent)
    .factory('charManagementListService', charManagementListService.factory);

export default charManagementList;
