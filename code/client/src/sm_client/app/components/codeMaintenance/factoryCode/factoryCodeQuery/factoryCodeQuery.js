// LINT_TAG 4F0271D0417879F23669E7B69DD3405F651E9E7F2C09CD1B330236CAF54AA8DA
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
