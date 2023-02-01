// LINT_TAG 79309CFFFE5E83DED2A843AF997931EB7D078C1AD4728DCEE12BE61D910A440D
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

import operationCodeApprovalsComponent from '../../../../codeMaintenance/operationCodeOld/operationCodeApprovals/operationCodeApprovals.component';
import operationCodeApprovalsService from '../../../../codeMaintenance/operationCodeOld/operationCodeApprovals/operationCodeApprovals.svc';

let mdManufacturingPlanOperationCodeApprovals = angular.module('mdManufacturingPlanOperationCodeApprovals', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=> {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodeapprovals', {
            "url":      '/mdmanufacturingplanoperationcodeapprovals',
            "template": '<mdmanufacturingplanoperationcodeapprovals></mdmanufacturingplanoperationcodeapprovals>'
        });
    })
    .directive('mdmanufacturingplanoperationcodeapprovals', operationCodeApprovalsComponent)
    .factory('operationCodeApprovalsService', operationCodeApprovalsService.factory);

export default mdManufacturingPlanOperationCodeApprovals;

