// LINT_TAG 26DB36060623C08EF8DC8E889C2601BE6D4F213B384B41BB3D4BD3FBC0CFFED3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amPartGroupListComponent from './amPartGroupList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amPartGroupListService from './amPartGroupList.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let ampartgrouplist = angular.module('ampartgrouplist', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ampartgrouptocommonrelation.ampartgrouplist', {
                url: '/ampartgrouplist',
                template: '<ampartgrouplist></ampartgrouplist>'
            });
    })
.directive('ampartgrouplist', amPartGroupListComponent)
.factory('amPartGroupListService', amPartGroupListService.factory);

export default ampartgrouplist;
