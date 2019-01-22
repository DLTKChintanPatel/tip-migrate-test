// LINT_TAG 4D6F420E9E5E1A907A94DB18C5D673061961B2EF5A99A534F1F74FB49D7FFEE2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import processCodeQueryComponent from './processCodeQuery.component';
import processCodeQueryService from './processCodeQuery.svc';

let processCodeQuery = angular.module('processCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.processcode.processcodequery', {
                url: '/processcodequery',
                template: '<processcodequery></processcodequery>'
            });
    })
.directive('processcodequery', processCodeQueryComponent)
.factory('processCodeQueryService', processCodeQueryService.factory);

export default processCodeQuery;