// LINT_TAG FF91F81EDD0D4A40E57BFC2C646F604F62EC5D7DD3B3B6C65E68FA62C0EDAE8C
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