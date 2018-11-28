// LINT_TAG E9F49CABA8F5D662903FA4933D14BCB4E0FFD22C8BC6026E02093E980DD18D40
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import snTestInspTcMaintenanceComponent from './snTestInspTcMaintenance.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import snTestInspTcMaintenanceService from './snTestInspTcMaintenance.svc';
import deviceApprovalMaintenance from './deviceApprovalMaintenance/deviceApprovalMaintenance';
import traceableBOM from './traceableBOM/traceableBOM';
import snTestInspTcMaintenanceDomain from './snTestInspTcMaintenance.domain';
import 'angular-ui-sortable';

let snTestInspTcMaintenance = angular.module('app.sntestinsptcmaintenance', [
    'ui.router',
    'ui.bootstrap',
    deviceApprovalMaintenance.name,
    traceableBOM.name
    //  caIdentification.name,
    //  caCauseCorrectiveAction.name,
    //  caClosure.name,
    //  caDiscrepancy.name,
    //  caApprovals.name,
    //  caFollowUp.name,
    //  caTaskPlan.name,
    //  caTypeList.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.sntestinsptcmaintenance', {
                abstract: true,
                url: '/sntestinsptcmaintenance',
                template: '<sntestinsptcmaintenance></sntestinsptcmaintenance>'
            });
    })
.directive('sntestinsptcmaintenance', snTestInspTcMaintenanceComponent)
.factory('sntestinsptcmaintenancedomain', snTestInspTcMaintenanceDomain.factory)
.factory('sntestinsptcmaintenanceservice', snTestInspTcMaintenanceService.factory);
export default snTestInspTcMaintenance;