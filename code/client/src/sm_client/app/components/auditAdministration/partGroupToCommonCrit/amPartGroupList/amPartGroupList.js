// LINT_TAG 4FA85D4DEF1C90A4557D54B3A882CF953E222C0526A50D75EE061FD51D9BBDEE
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
