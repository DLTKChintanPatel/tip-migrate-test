'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import mdWorkOrderComponent from './mdWorkOrder.component';
import mdWorkOrderService from './mdWorkOrder.svc';
import woQuery from './woQuery/woQuery';
import woList from './woList/woList';

let mdWorkOrder = angular.module('mdWorkOrder', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    woQuery.name,
    woList.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdworkorder', {
                url: '/mdworkorder',
                template: '<mdworkorder></mdworkorder>'
            });
    })
    .directive('mdworkorder', mdWorkOrderComponent)
    .factory('mdWorkOrderService', mdWorkOrderService.factory);

export default mdWorkOrder;