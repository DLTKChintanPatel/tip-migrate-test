// LINT_TAG 94C8EC10186D960882BE75C3FF36717044B20392A814A5C72A62D3E6E47C27EE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import approvalGroupQueryComponent from './approvalGroupQuery.component';
import approvalGroupQueryService from './approvalGroupQuery.svc';

let approvalGroupQuery = angular.module('approvalGroupQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup.approvalgroupquery', {
                url: '/approvalgroupquery',
                template: '<approvalgroupquery></approvalgroupquery>'
            });
    })
.directive('approvalgroupquery', approvalGroupQueryComponent)
.factory('approvalGroupQueryService', approvalGroupQueryService.factory);

export default approvalGroupQuery;