// LINT_TAG 393DA64B514F1AD8E3ED13DBE44A89FF9A184D70007807147B2B47CABDE1E227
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
