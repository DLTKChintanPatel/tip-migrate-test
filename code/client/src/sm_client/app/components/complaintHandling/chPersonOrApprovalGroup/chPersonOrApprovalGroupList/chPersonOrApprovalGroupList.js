// LINT_TAG EB3DF819BAC5A37D56547DDB842A28D5400D9E72A4DA2F3802FEC2D3BC9AE262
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
