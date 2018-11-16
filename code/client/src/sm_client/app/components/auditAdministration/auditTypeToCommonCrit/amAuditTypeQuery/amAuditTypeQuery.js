// LINT_TAG 3186C82CF4709B91198AA368EDEF6C63E8B64C0FDDAEA3BCCE245C4A58BAF98F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amAuditTypeQueryComponent from './amAuditTypeQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
