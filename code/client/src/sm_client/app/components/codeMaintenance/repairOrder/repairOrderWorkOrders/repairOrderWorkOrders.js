// LINT_TAG 9A802A0EBA34900DDF9B9DA22A5B3EE2CAEDFB021F842F0DED0935AE6322C2C3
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
