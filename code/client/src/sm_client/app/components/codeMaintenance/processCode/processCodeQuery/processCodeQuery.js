// LINT_TAG BD4ED651CD3B203D32D2F79DB40DBF507361CB9F18BBDEDE9021368550194A9D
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