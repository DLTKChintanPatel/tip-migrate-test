// LINT_TAG 88B47117EA74412F33CF5DDF26D492060FCAAA9C2F3EA8BE5DE6FCFE520B5CE0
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
import repairOrderDomain from './repairOrder.domain';

import 'angular-ui-sortable';

let repairOrder = angular.module('repairorder', [
    'ui.router',
    'ui.bootstrap',
    repairOrderQuery.name,
    repairOrderList.name,
    repairOrderFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.repairorder', {
                abstract: false,
                url: '/repairorder',
                params: {
                    accessType: null,
                },
                template: '<repairorder></repairorder>'
            });
    })
.directive('repairorder', repairOrderComponent)
.factory('repairorderdomain', repairOrderDomain.factory)
.factory('repairorderservice', repairOrderService.factory)
export default repairOrder;