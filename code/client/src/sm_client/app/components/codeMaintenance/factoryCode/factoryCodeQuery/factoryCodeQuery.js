// LINT_TAG 4F71D738E2A18754408AC06366DDE6B2A8A5AAD8E92B7289060BD79D5FDC35BE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryCodeQueryComponent from './factoryCodeQuery.component';
import factoryCodeQueryService from './factoryCodeQuery.svc';

let factoryCodeQuery = angular.module('factoryCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.factorycode.factorycodequery', {
                url: '/factorycodequery',
                template: '<factorycodequery></factorycodequery>'
            });
    })
.directive('factorycodequery', factoryCodeQueryComponent)
.factory('factoryCodeQueryService', factoryCodeQueryService.factory);

export default factoryCodeQuery;
