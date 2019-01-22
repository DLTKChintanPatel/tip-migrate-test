// LINT_TAG A6B711E8B9C0EBE242E69723E472BD04597D8B7CDEC70B86878693951B141C31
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
