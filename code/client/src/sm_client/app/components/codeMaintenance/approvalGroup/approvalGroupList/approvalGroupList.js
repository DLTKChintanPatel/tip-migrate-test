// LINT_TAG CD94BE547E966E861EB010B6A93C2DC5DA505892A5A716622206618BB5D328FC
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