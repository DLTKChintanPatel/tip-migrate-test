// LINT_TAG F40FBAB990D73C1BEA2B96CA21F1F5039C082CA855EBCF152941DE6FEADBEDEA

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

let amaudittypetocommoncrit = angular.module('amaudittypetocommoncrit', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amaudittypetocommonrelation.amaudittypetocommoncrit', {
                url: '/amaudittypetocommoncrit',
                template: '<amaudittypetocommoncrit></amaudittypetocommoncrit>'
            });
    })
.directive('amaudittypetocommoncrit', amAuditTypeToCommonCritComponent)
.factory('amAuditTypeToCommonCritService', amAuditTypeToCommonCritService.factory);

export default amaudittypetocommoncrit;