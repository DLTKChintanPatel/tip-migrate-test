// LINT_TAG 3BCD9FDD768FB997262B3CB5472DC096E005BF0FBC5C735E9141ABC76C72DBB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetRepairQueryComponent from './assetRepairQuery.component';
import assetRepairQueryService from './assetRepairQuery.svc';

let assetRepairQuery = angular.module('assetRepairQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetrepair.assetrepairquery', {
                url: '/assetrepairquery',
                template: '<assetrepairquery></assetrepairquery>'
            });
    })
.directive('assetrepairquery', assetRepairQueryComponent)
.factory('assetrepairqueryService', assetRepairQueryService.factory);

export default assetRepairQuery;
