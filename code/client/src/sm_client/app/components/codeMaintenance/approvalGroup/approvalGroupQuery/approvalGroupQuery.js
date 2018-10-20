// LINT_TAG E87ED6829555772AD0318A755F855A87E7494C4E58F99498B831786FECE0354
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