// LINT_TAG 9105BED35413D7405A40E7964833C488863D6C6914A647B19114289806FBAD91
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import programCodeQueryComponent from './programCodeQuery.component';
import programCodeQueryService from './programCodeQuery.svc';

let programCodeQuery = angular.module('programCodeQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.programcode.programcodequery', {
                "url":      '/programcodequery',
                "template": '<programcodequery></programcodequery>'
            });
    })
    .directive('programcodequery', programCodeQueryComponent)
    .factory('programCodeQueryService', programCodeQueryService.factory);

export default programCodeQuery;