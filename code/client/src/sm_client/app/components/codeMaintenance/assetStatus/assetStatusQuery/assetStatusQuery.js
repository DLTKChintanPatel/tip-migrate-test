// LINT_TAG A7A25FC53023B0877545BEC447C71E86860A7B5263BCF788030D193937B2BC87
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
