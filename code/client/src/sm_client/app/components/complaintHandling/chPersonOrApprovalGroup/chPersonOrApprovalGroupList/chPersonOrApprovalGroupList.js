// LINT_TAG 162D654CBB4F62CA09AC732A0ED7C7D529E9F5B9570F3AD45F0CA3D7AD8FA782
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import chPersonOrApprovalGroupListComponent from './chPersonOrApprovalGroupList.component';
import chPersonOrApprovalGroupListService from './chPersonOrApprovalGroupList.svc';

let chPersonOrApprovalGroupList = angular.module('app.chpersonorapprovalgroup.chpersonorapprovalgrouplist', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chpersonorapprovalgroup.chpersonorapprovalgrouplist', {
                url: '/chpersonorapprovalgrouplist',
                template: '<chpersonorapprovalgrouplist></chpersonorapprovalgrouplist>'
            });
    })
.directive('chpersonorapprovalgrouplist', chPersonOrApprovalGroupListComponent)
.factory('chPersonOrApprovalGroupListService', chPersonOrApprovalGroupListService.factory);

export default chPersonOrApprovalGroupList;
