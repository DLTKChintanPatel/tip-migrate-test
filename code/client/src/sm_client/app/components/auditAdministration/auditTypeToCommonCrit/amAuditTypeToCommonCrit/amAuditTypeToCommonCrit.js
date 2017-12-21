
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amAuditTypeToCommonCritComponent from './amAuditTypeToCommonCrit.component';
import amAuditTypeToCommonCritService from './amAuditTypeToCommonCrit.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let amaudittypetocommoncrit = angular.module('amaudittypetocommoncrit', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditadministration.amaudittypetocommoncrit', {
                url: '/amaudittypetocommoncrit',
                template: '<amaudittypetocommoncrit></amaudittypetocommoncrit>'
            });
    })
.directive('amaudittypetocommoncrit', amAuditTypeToCommonCritComponent)
.factory('amAuditTypeToCommonCritService', amAuditTypeToCommonCritService.factory);

export default amaudittypetocommoncrit;