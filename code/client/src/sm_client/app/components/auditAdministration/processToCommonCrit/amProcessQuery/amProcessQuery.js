// LINT_TAG 9762B23C7FA7056F9B97F35100066B81793878A97F13BC4B0FC2C5391AD815F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amProcessQueryComponent from './amProcessQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amProcessQueryService from './amProcessQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let amprocessquery = angular.module('amprocessquery', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amprocesstocommonrelation.amprocessquery', {
                url: '/amprocessquery',
                template: '<amprocessquery></amprocessquery>'
            });
    })
.directive('amprocessquery', amProcessQueryComponent)
.factory('amProcessQueryService', amProcessQueryService.factory);

export default amprocessquery;
