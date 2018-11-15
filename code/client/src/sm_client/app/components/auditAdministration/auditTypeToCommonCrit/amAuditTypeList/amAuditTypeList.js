// LINT_TAG 4D38000844D4909E49ABB1597F4200E7D0FC9319E648B3C3EC0533BC67F685B7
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
