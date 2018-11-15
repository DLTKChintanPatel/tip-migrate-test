// LINT_TAG 23E3474F33A4622CF0CE35E52B559642468AD67EDC8D2FBE9A789461E2C3F0EF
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

let amaudittypelist = angular.module('amaudittypelist', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amaudittypetocommonrelation.amaudittypelist', {
                url: '/amaudittypelist',
                template: '<amaudittypelist></amaudittypelist>'
            });
    })
.directive('amaudittypelist', amAuditTypeListComponent)
.factory('amAuditTypeListService', amAuditTypeListService.factory);

export default amaudittypelist;
