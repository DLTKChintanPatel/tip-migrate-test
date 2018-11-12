// LINT_TAG C8B641F6A45E654EA5512FAD80E49D1EA2537C3DE717D7D19535B2A40F860D1A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amPartGroupQueryComponent from './amPartGroupQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amPartGroupQueryService from './amPartGroupQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let ampartgroupquery = angular.module('ampartgroupquery', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ampartgrouptocommonrelation.ampartgroupquery', {
                url: '/ampartgroupquery',
                template: '<ampartgroupquery></ampartgroupquery>'
            });
    })
.directive('ampartgroupquery', amPartGroupQueryComponent)
.factory('amPartGroupQueryService', amPartGroupQueryService.factory);

export default ampartgroupquery;
