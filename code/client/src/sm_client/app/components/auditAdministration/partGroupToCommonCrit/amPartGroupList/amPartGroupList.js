// LINT_TAG 20E93285A61A12668F7258C39764940AB914567EA1063DB2D7AEBF1C18E367CE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amPartGroupListComponent from './amPartGroupList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
