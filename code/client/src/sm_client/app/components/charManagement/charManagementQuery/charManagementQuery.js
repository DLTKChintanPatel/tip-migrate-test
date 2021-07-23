// LINT_TAG 8CFDE1AE574F8920D8A8E1535BD9309C1094B19A47C34A3AF5A8743B39692E83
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
