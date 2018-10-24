// LINT_TAG B9EB7D80897BE87FB9B39C38C0AA5E86A575A0F63E679BD7D91666243303B566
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