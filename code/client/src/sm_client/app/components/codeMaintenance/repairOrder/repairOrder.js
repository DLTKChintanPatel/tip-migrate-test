// LINT_TAG B484769606AE51310018C2F08BAB29259DF21C600C87E1CB81C9DF490678E7CC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import repairOrderComponent from './repairOrder.component';
import 'angular-sanitize';
import repairOrderService from './repairOrder.svc';
import repairOrderQuery from './repairOrderQuery/repairOrderQuery';
import repairOrderList from './repairOrderList/repairOrderList';
import repairOrderFormView from './repairOrderFormView/repairOrderFormView';
import repairOrderWorkOrders from './repairOrderWorkOrders/repairOrderWorkOrders';
import repairOrderDomain from './repairOrder.domain';
import messageDialogBox from '../../../components/messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';

let repairOrder = angular.module('repairorder', [
    'ui.router',
    'ui.bootstrap',
    repairOrderQuery.name,
    repairOrderList.name,
    repairOrderFormView.name,
    repairOrderWorkOrders.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.repairorder', {
                "abstract": false,
                "url":      '/repairorder',
                "params":   {
                    "accessType": null,
                },
                "template": '<repairorder></repairorder>'
            });
    })
    .directive('repairorder', repairOrderComponent)
    .factory('repairorderdomain', repairOrderDomain.factory)
    .factory('repairorderservice', repairOrderService.factory);
export default repairOrder;