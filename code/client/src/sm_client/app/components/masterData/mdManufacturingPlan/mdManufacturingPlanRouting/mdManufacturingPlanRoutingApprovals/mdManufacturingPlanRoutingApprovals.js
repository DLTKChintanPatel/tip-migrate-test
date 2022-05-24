// LINT_TAG C8C48B36947AB5B912D81DEF97B50EF95FBE68B01522D51F6DC4CB7386B47C1D
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import grid from '../../../../grid/grid';

import mdManufacturingPlanRoutingApprovalsComponent from './mdManufacturingPlanRoutingApprovals.component';
import MdManufacturingPlanRoutingApprovalsService from './mdManufacturingPlanRoutingApprovals.svc';

let mdManufacturingPlanRoutingApprovals = angular.module('mdManufacturingPlanRoutingApprovals', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=> {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingapprovals', {
            "url":      '/mdmanufacturingplanroutingapprovals',
            "template": '<mdmanufacturingplanroutingapprovals></mdmanufacturingplanroutingapprovals>'
        });
    })
    .directive('mdmanufacturingplanroutingapprovals', mdManufacturingPlanRoutingApprovalsComponent)
    .factory('routingApprovalsService', MdManufacturingPlanRoutingApprovalsService.factory);

export default mdManufacturingPlanRoutingApprovals;

