// LINT_TAG 1C4EBA9847E778BA4127D97135F8E0E3D664C2FD0BE4E89EC7323A61FF106497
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