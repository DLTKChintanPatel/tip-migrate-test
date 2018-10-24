// LINT_TAG 254F3BDC9030E1F25A68964FFF9E4D13B11FD57A9C320B9F7CB1328024B455C1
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