// LINT_TAG 94693436194AA165C04BA0CF52F85A15E75A91CF130AA7DADE52C500AAA2749
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import repairOrderWorkOrdersComponent from './repairOrderWorkOrders.component';
import repairOrderWorkOrdersService from './repairOrderWorkOrders.svc';

let repairOrderWorkOrders = angular.module('repairOrderWorkOrders', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.repairorder.repairorderworkorders', {
                "url":      '/repairorderworkorders',
                "template": '<repairorderworkorders></repairorderworkorders>'
            });
    })
    .directive('repairorderworkorders', repairOrderWorkOrdersComponent)
    .factory('repairOrderWorkOrdersService', repairOrderWorkOrdersService.factory);

export default repairOrderWorkOrders;
