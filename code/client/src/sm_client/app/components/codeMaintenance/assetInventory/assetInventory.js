// LINT_TAG A403A698462064B0D3B8FEF13740838E89FF13BE3CA32B8E5A2D8FEB452F2E69
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetInventoryComponent from './assetInventory.component';
import 'angular-sanitize';
import assetInventoryService from './assetInventory.svc';
import assetInventoryQuery from './assetInventoryQuery/assetInventoryQuery';
import assetInventoryList from './assetInventoryList/assetInventoryList';
import assetInventoryDomain from './assetInventory.domain';
import 'angular-ui-sortable';

let assetInventory = angular.module('app.assetinventory', [
    'ui.router',
    'ui.bootstrap',
    assetInventoryQuery.name,
    assetInventoryList.name
    ])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.assetinventory', {
                abstract: false,
                url: '/assetinventory',
                params: {
                    accessType: null,
                },
                template: '<assetinventory></assetinventory>'
            });
    })
.directive('assetinventory', assetInventoryComponent)
.factory('assetinventorydomain', assetInventoryDomain.factory)
.factory('assetinventoryservice', assetInventoryService.factory);
export default assetInventory;