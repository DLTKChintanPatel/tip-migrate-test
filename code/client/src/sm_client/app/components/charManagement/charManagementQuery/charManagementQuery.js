// LINT_TAG 98F31C413D37520998C394FE5E414DF67B2ADBA8E8ACBD368866BDD2AD1F81B6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import charManagementQueryComponent from './charManagementQuery.component';
import charManagementQueryService from './charManagementQuery.svc';

let charManagementQuery = angular.module('charManagementQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.charmanagement.charmanagementquery', {
                "url":      '/charmanagementquery',
                "template": '<charmanagementquery></charmanagementquery>'
            });
    })
    .directive('charmanagementquery', charManagementQueryComponent)
    .factory('charManagementQueryService', charManagementQueryService.factory);

export default charManagementQuery;
