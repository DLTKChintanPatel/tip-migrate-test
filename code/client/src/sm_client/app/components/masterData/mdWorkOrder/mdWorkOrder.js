// LINT_TAG EF02B32A39BE2D0BFFDC443E05B05D435B18DA5246EF6F74C6354FD3234E6595
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import mdWorkOrderComponent from './mdWorkOrder.component';
import mdWorkOrderService from './mdWorkOrder.svc';
import woOpStepRel from './woOpStepRel/woOpStepRel';
import woBOM from './woBOM/woBOM';
import woPickList from './woPickList/woPickList';
import woSerialNumbers from './woSerialNumbers/woSerialNumbers';
import woNotes from './woNotes/woNotes';
import woQuery from './woQuery/woQuery';
import woList from './woList/woList';
import woPriority from './woPriority/woPriority';
import workOrder from './workOrder/workOrder';
import mdWorkOrderDomain from './mdWorkOrder.domain';
import mdWorkOrderApprovals from './mdWorkOrderApproval/mdWorkOrderApprovals';

let mdWorkOrder = angular.module('mdWorkOrder', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    woQuery.name,
    woList.name,
    workOrder.name,
    woNotes.name,
    woSerialNumbers.name,
    woPickList.name,
    woBOM.name,
    woOpStepRel.name,
    mdWorkOrderApprovals.name,
    woPriority.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdworkorder', {
                "url":      '/mdworkorder',
                "template": '<mdworkorder></mdworkorder>'
            });
    })
    .directive('mdworkorder', mdWorkOrderComponent)
    .factory('mdworkorderdomain', mdWorkOrderDomain.factory)
    .factory('mdWorkOrderService', mdWorkOrderService.factory);

export default mdWorkOrder;
