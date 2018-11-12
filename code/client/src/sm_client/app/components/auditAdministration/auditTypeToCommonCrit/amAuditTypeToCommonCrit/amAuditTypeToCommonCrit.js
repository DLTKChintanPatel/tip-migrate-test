// LINT_TAG 5811ED8D2E8FCBDC069B3849198B191785CE2AEF2A26AB945F53572BE15F1A18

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