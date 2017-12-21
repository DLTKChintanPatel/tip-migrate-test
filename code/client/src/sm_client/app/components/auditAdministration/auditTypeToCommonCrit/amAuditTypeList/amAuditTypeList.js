'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amAuditTypeListComponent from './amAuditTypeList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amAuditTypeListService from './amAuditTypeList.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let amaudittypelist = angular.module('amaudittypelist', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditadministration.amaudittypelist', {
                url: '/amaudittypelist',
                template: '<amaudittypelist></amaudittypelist>'
            });
    })
.directive('amaudittypelist', amAuditTypeListComponent)
.factory('amAuditTypeListService', amAuditTypeListService.factory);

export default amaudittypelist;
