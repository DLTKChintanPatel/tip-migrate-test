// LINT_TAG 8A030EF11EA9534065924ECC249FE220F39BF18D887E023A84C67DD47F552415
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
            .state('app.auditadministration.ampartgrouplist', {
                url: '/ampartgrouplist',
                template: '<ampartgrouplist></ampartgrouplist>'
            });
    })
.directive('ampartgrouplist', amPartGroupListComponent)
.factory('amPartGroupListService', amPartGroupListService.factory);

export default ampartgrouplist;
