'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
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