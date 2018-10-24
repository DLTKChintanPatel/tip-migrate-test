// LINT_TAG 6DC318AB6902B35FA91101B4971D298369FB151AFF72441FD9D526D5D76DF057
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
