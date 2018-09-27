// LINT_TAG CC60ED9893C34186504845FC25C4ED65EADE77EA2E6A0ECBD73DA2A02DAB1AA3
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