// LINT_TAG CCF7AB1AE42F7E62B3D13255C633642A0BAD71D4DF35BAA663F78B4F91C70CB4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import recordLockQueryComponent from './recordLockQuery.component';
import recordLockQueryService from './recordLockQuery.svc';

let recordLockQuery = angular.module('recordLockQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.codemaintenance.recordlock.recordlockquery', {
            url: '/recordlockquery',
            template: '<recordlockquery></recordlockquery>'
        });
})
.directive('recordlockquery', recordLockQueryComponent)
.factory('recordLockQueryService', recordLockQueryService.factory);

export default recordLockQuery;