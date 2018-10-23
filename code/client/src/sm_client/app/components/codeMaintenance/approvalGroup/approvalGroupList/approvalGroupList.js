// LINT_TAG 4F8CD242202848193528F1F3DEFA48E4C8389E2CDE72091157DB0451EBE4938B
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