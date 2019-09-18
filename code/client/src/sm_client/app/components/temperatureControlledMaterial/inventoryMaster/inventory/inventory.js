// LINT_TAG 1D8CBFACCE9566D02FBF1A6CF688156727922EA464E84DB5B356D11C91528209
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
    'ui.router', 'dx', 'ngSanitize', 'app.common', assetNumberFindForm.name, poNumberFindForm.name, receiverFindForm.name, workOrderFindForm.name,
    infoDrilldownForm.name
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
