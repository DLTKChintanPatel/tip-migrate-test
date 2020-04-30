// LINT_TAG 1FD01ABA221289A7E054205B94B143BEEE9DB4641526249658594EBFC95B2D05
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdManufacturingPlanRoutingComponent from './mdManufacturingPlanRouting.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import mdManufacturingPlanRoutingService from './mdManufacturingPlanRouting.svc';
import mdManufacturingPlanRoutingRoute from './mdManufacturingPlanRoutingRoute/mdManufacturingPlanRoutingRoute';
import mdManufacturingPlanRoutingOpStep from './mdManufacturingPlanRoutingOpStep/mdManufacturingPlanRoutingOpStep';
import mdManufacturingPlanRoutingApprovals from './mdManufacturingPlanRoutingApprovals/mdManufacturingPlanRoutingApprovals';
import massUpdateWorkOrder from '../../mdRouting/mdRoutingOpStep/massUpdateWorkOrder/massUpdateWorkOrder';
import routeCodeFindForm from '../../../common/routeCodeFindForm/routeCodeFindForm';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';

let mdManufacturingPlanRouting = angular.module('mdManufacturingPlanRouting', [
    'ui.router',
    'ui.bootstrap',
    mdManufacturingPlanRoutingRoute.name,
    mdManufacturingPlanRoutingOpStep.name,
    mdManufacturingPlanRoutingApprovals.name,
    massUpdateWorkOrder.name,
    routeCodeFindForm.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting', {
                "abstract": true,
                "url":      '/mdmanufacturingplanrouting',
                "template": '<mdmanufacturingplanrouting></mdmanufacturingplanrouting>'
            });
    })
    .directive('mdmanufacturingplanrouting', mdManufacturingPlanRoutingComponent)
    .factory('mdManufacturingPlanRoutingService', mdManufacturingPlanRoutingService.factory);
export default mdManufacturingPlanRouting;