// LINT_TAG 9DFFC476A90BB889FB424108286770C45868949D8BBE70EF93C4D659A6247D78
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import approvalGroupListComponent from './approvalGroupList.component';
import approvalGroupListService from './approvalGroupList.svc';

let approvalGroupList = angular.module('approvalGroupList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup.approvalgrouplist', {
                url: '/approvalgrouplist',
                template: '<approvalgrouplist></approvalgrouplist>'
            });
    })
.directive('approvalgrouplist', approvalGroupListComponent)
.factory('approvalGroupListService', approvalGroupListService.factory);

export default approvalGroupList;