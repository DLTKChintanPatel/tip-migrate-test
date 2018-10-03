// LINT_TAG 9CC5FA9086BD2CF228B49A140BBACEEABE66974B187FB42874F5549968AEE928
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
                template: '<standarddispositionquery></standarddispositionquery>'
            });
    })
.directive('standarddispositionquery', standardDispositionQueryComponent)
.factory('standardDispositionQueryService', standardDispositionQueryService.factory);

export default standardDispositionQuery;