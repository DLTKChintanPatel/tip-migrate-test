// LINT_TAG 9FB302F528152FEE4472156B4ECADEB668BB39F38782B323AF278F2AA7252F25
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
