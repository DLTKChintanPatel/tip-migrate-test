// LINT_TAG DE7883B276B5B45A233244C285B6F4F2FFC447FB85F91C9A2885798F85CA2401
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