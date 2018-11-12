// LINT_TAG 6370056C6C80978C26CE2D355DB7A40AEAA1DD1272D9C002361BD1E1785799F8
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