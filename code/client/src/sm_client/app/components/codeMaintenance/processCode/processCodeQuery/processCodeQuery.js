// LINT_TAG ECDD4AD7BDAA2141441903CD9A7C0F5A11A05F38EC3B5F0ACB8E31445A65D5B9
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