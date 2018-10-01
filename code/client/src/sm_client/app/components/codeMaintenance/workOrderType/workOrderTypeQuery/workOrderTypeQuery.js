// LINT_TAG 77891B4FB8145D33493CC297BD7725C3A07F87034F629BE652EAAAB7219BCB18
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import workOrderTypeQueryComponent from './workOrderTypeQuery.component';
import workOrderTypeQueryService from './workOrderTypeQuery.svc';

let workOrderTypeQuery = angular.module('workOrderTypeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workordertype.workordertypequery', {
                url: '/workordertypequery',
                template: '<workordertypequery></workordertypequery>'
            });
    })
.directive('workordertypequery', workOrderTypeQueryComponent)
.factory('workOrderTypeQueryService', workOrderTypeQueryService.factory);

export default workOrderTypeQuery;