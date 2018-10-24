// LINT_TAG 371EDFE743D3E82689B02F00BE9B2FF66AAE1D47050718D09BBCEF9A742C4E74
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
