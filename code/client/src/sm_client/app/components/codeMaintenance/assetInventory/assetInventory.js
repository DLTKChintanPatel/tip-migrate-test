// LINT_TAG 9437D8410674DB6263DAE2956BE33AFCC41C205054C2DB36FF81357071F290A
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

import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';

let assetInventory = angular.module('app.assetinventory', [
    'ui.router',
    'ui.bootstrap',
    assetInventoryQuery.name,
    assetInventoryList.name,
    partNumberFindForm.name,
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