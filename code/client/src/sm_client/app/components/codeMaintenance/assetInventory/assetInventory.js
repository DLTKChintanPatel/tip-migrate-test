// LINT_TAG E694DA5296082A32D189F494BEC6598B066F7F0A690D2B9E460DC37C71148279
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

import assetNumberFindForm from '../../common/assetNumberFindForm/assetNumberFindForm';

let assetInventory = angular.module('app.assetinventory', [
    'ui.router',
    'ui.bootstrap',
    assetInventoryQuery.name,
    assetInventoryList.name,
    assetNumberFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.assetinventory', {
                "abstract": false,
                "url":      '/assetinventory',
                "params":   {
                    "accessType": null,
                },
                "template": '<assetinventory></assetinventory>'
            });
    })
    .directive('assetinventory', assetInventoryComponent)
    .factory('assetinventorydomain', assetInventoryDomain.factory)
    .factory('assetinventoryservice', assetInventoryService.factory);
export default assetInventory;
