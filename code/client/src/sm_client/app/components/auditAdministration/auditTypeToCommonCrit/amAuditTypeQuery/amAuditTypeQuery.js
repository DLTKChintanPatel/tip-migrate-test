// LINT_TAG 8E3C0E8D446155F33E8F2F67597CD18B68E8051C9609E71BB8E0EC45C344C5EB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amAuditTypeQueryComponent from './amAuditTypeQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import amAuditTypeQueryService from './amAuditTypeQuery.svc';
import 'angular-ui-sortable';

let amaudittypequery = angular.module('amaudittypequery', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amaudittypetocommonrelation.amaudittypequery', {
                url: '/amaudittypequery',
                template: '<amaudittypequery></amaudittypequery>'
            });
    })
.directive('amaudittypequery', amAuditTypeQueryComponent)
.factory('amAuditTypeQueryService', amAuditTypeQueryService.factory);

export default amaudittypequery;
