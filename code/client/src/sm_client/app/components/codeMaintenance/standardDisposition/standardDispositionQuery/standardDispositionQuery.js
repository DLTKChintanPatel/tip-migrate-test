// LINT_TAG 36AAC3C64CA5C7A62D7E65A585DF02D6481C8C411D3CFBFA93360351B9B0596E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import standardDispositionQueryComponent from './standardDispositionQuery.component';
import standardDispositionQueryService from './standardDispositionQuery.svc';

let standardDispositionQuery = angular.module('standardDispositionQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standarddisposition.standarddispositionquery', {
                url: '/standarddispositionquery',
                template: '<standarddispositionquery></standarddispositionquery>',
                params: {
                    accessType: null,
                },
            });
    })
.directive('standarddispositionquery', standardDispositionQueryComponent)
.factory('standardDispositionQueryService', standardDispositionQueryService.factory);

export default standardDispositionQuery;