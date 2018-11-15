// LINT_TAG DBDBE096830938F7D53F8005677CCA9A04174FF4CC0C84698A52815352D0FC5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetStatusQueryComponent from './assetStatusQuery.component';
import assetStatusQueryService from './assetStatusQuery.svc';

let assetstatusQuery = angular.module('assetstatusquery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetstatus.assetstatusquery', {
                url: '/assetstatusquery',
                template: '<assetstatusquery></assetstatusquery>'
            });
    })
.directive('assetstatusquery', assetStatusQueryComponent)
.factory('assetstatusqueryService', assetStatusQueryService.factory);

export default assetstatusQuery;