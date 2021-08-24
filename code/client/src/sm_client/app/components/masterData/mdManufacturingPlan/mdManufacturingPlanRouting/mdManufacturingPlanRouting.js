// LINT_TAG 2899AB946D0785BC92A9F17104219A32CFD9C94EFC58C0DACA31625591D651CC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdManufacturingPlanRoutingComponent from './mdManufacturingPlanRouting.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import MdManufacturingPlanRoutingService from './mdManufacturingPlanRouting.svc';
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
    .factory('mdManufacturingPlanRoutingService', MdManufacturingPlanRoutingService.factory);
export default mdManufacturingPlanRouting;