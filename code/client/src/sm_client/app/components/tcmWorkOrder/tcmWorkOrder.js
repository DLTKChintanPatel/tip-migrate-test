'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';
import tcmWorkOrderComponent from './tcmWorkOrder.component';
import tcmWorkOrderDomain from './tcmWorkOrder.domain';
import tcmWorkOrderList from './tcmWorkOrderList/tcmWorkOrderList';
import workOrderFindModule from '../common/workOrderFindForm/workOrderFindForm';

let tcmWorkOrder = angular.module('tcmWorkOrder', [
    'ui.router',
    'ui.bootstrap',
    tcmWorkOrderList.name,
    messageDialogBox.name,
    workOrderFindModule.name
])
.config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.tcmworkorder', {
            url: '/tcmworkorder',
            abstract: false,
            template: '<tcmworkorder> </tcmworkorder>'
        })
})
.directive('tcmworkorder', tcmWorkOrderComponent)
.factory('tcmWorkOrderDomain', tcmWorkOrderDomain.factory)
export default tcmWorkOrder;