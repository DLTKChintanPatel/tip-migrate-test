// LINT_TAG B9EFCDE92331AC66645CF20D5216AF45001E628112C6BBC071470129F34EA8C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetStatusQueryComponent from './assetStatusQuery.component';
import assetStatusQueryService from './assetStatusQuery.svc';

let assetStatusQuery = angular.module('assetStatusQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetstatus.assetstatusquery', {
                url: '/assetstatusquery',
                template: '<assetstatusquery></assetstatusquery>'
            });
    })
.directive('assetstatusquery', assetStatusQueryComponent)
.factory('assetstatusqueryService', assetStatusQueryService.factory);

export default assetStatusQuery;
