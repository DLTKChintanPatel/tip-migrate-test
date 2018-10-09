// LINT_TAG FA23AF01657F7035CBCAAC90B000D397B56AAA0ACAA210CB89204A623E282FC6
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