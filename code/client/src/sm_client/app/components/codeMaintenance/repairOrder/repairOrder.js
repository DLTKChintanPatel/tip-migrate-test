// LINT_TAG A5A787ADD4D8A9E34CBD467A94CB4EEA60B5C65806BED916180BA7801399D432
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