// LINT_TAG FF93E2697C2C45C2C9F3ED305C05925719CF892CC79830BF956C0719BF3E1A74
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import inventoryService from './inventory.svc';
import inventoryComponent from './inventory.component';
import assetNumberFindForm from './../../../common/assetNumberFindForm/assetNumberFindForm';
import poNumberFindForm from './../../../common/poNumberFindForm/poNumberFindForm';
import receiverFindForm from './../../../common/receiverFindForm/receiverFindForm';
import workOrderFindForm from './../../../common/workOrderFindForm/workOrderFindForm';
import infoDrilldownForm from './../../../common/infoDrilldownForm/infoDrilldownForm';

let inventory = angular.module('inventory', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', assetNumberFindForm.name, poNumberFindForm.name,
    receiverFindForm.name, workOrderFindForm.name, infoDrilldownForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.inventorymaster.inventory', {
                "url":      '/inventory',
                "template": '<inventory></inventory>'
            });
    })
    .directive('inventory', inventoryComponent)
    .factory('inventoryService', inventoryService.factory);

export default inventory;
