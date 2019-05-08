'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdWorkOrderApproval from './mdWorkOrderApprovals.component';
import mdWorkOrderApprovalService from './mdWorkOrderApprovals.svc';
import gaApprovals from '../../../../components/common/genericApproval/genericApproval';
import 'angular-sanitize';
import 'angular-ui-sortable';

let mdWorkOrderApprovals = angular.module('mdworkorderapprovals', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable', gaApprovals.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdworkorder.mdworkorderapprovals', {
                "url":      '/mdworkorderapprovals',
                "template": '<mdworkorderapprovals></mdworkorderapprovals>'
            });
    })
    .directive('mdworkorderapprovals', mdWorkOrderApproval)
    .factory('mdWorkOrderApprovalService', mdWorkOrderApprovalService.factory);

export default mdWorkOrderApprovals;
