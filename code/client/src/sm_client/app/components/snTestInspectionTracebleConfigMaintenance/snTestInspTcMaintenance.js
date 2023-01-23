// LINT_TAG A7ACC817DFF7B7319A27E9474666CC0B9B3A36EC509C8F48145DB45AB4DCDB8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import snTestInspTcMaintenanceComponent from './snTestInspTcMaintenance.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import snTestInspTcMaintenanceService from './snTestInspTcMaintenance.svc';
import deviceApprovalMaintenance from './deviceApprovalMaintenance/deviceApprovalMaintenance';
import traceableBOM from './traceableBOM1/traceableBOM';
import snTestInspTcMaintenanceDomain from './snTestInspTcMaintenance.domain';
import 'angular-ui-sortable';

let snTestInspTcMaintenance = angular.module('app.sntestinsptcmaintenance', [
    'ui.router',
    'ui.bootstrap',
    deviceApprovalMaintenance.name,
    // traceableBOM.name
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
                "abstract": true,
                "url":      '/sntestinsptcmaintenance',
                "template": '<sntestinsptcmaintenance></sntestinsptcmaintenance>'
            });
    })
    .directive('sntestinsptcmaintenance', snTestInspTcMaintenanceComponent)
    .factory('sntestinsptcmaintenancedomain', snTestInspTcMaintenanceDomain.factory)
    .factory('sntestinsptcmaintenanceservice', snTestInspTcMaintenanceService.factory);
export default snTestInspTcMaintenance;