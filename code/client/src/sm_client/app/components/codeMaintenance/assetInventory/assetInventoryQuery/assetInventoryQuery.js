// LINT_TAG 3BCD9FDD768FB997262B3CB5472DC096E005BF0FBC5C735E9141ABC76C72DBB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetInventoryQueryComponent from './assetInventoryQuery.component';
import assetInventoryQueryService from './assetInventoryQuery.svc';

let assetInventoryQuery = angular.module('assetInventoryQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetinventory.assetinventoryquery', {
                url: '/assetinventoryquery',
                template: '<assetinventoryquery></assetinventoryquery>'
            });
    })
.directive('assetinventoryquery', assetInventoryQueryComponent)
.factory('assetinventoryqueryService', assetInventoryQueryService.factory);

export default assetInventoryQuery;
