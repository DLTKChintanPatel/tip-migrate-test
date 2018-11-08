// LINT_TAG 52D7E71D32ACAC993F2DFA6934F23ED2D141E98CF6C49978033305ECE52C97A6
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
