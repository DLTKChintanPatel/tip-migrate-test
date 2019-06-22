// LINT_TAG BA50F7118E8EF1CBED31B66FD65FC827A96DBF1E5E8888472BA2C04DA66A7F3A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import chPersonOrApprovalGroupComponent from './chPersonOrApprovalGroup.component';
import chPersonOrApprovalGroupService from './chPersonOrApprovalGroup.svc';
import chPersonOrApprovalGroupDomain from './chPersonOrApprovalGroup.domain';

// Child Screens
import chPersonOrApprovalGroupQuery from './chPersonOrApprovalGroupQuery/chPersonOrApprovalGroupQuery';
import chPersonOrApprovalGroupList from './chPersonOrApprovalGroupList/chPersonOrApprovalGroupList';

let chPersonOrApprovalGroup = angular.module('app.chpersonorapprovalgroup', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    chPersonOrApprovalGroupQuery.name,
    chPersonOrApprovalGroupList.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chpersonorapprovalgroup', {
                url: '/chpersonorapprovalgroup',
                template: '<chpersonorapprovalgroup></chpersonorapprovalgroup>'
            });
    })
.directive('chpersonorapprovalgroup', chPersonOrApprovalGroupComponent)
.factory('chPersonOrApprovalGroupService', chPersonOrApprovalGroupService.factory)
.factory('chPersonOrApprovalGroupDomain', chPersonOrApprovalGroupDomain.factory);

export default chPersonOrApprovalGroup;
