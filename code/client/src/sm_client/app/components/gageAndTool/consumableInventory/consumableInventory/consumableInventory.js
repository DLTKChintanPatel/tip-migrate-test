// LINT_TAG 379E7C1CF5C461412C145183B705AACA73A9E1FB8ED96ABF7FEEEB258831D99
'use strict';

import 'angular-ui';
import 'angular-sanitize';
import 'angular-ui-router';
import 'angular-ui-sortable';
import angular from 'angular';
import consumableInventoryService from './consumableInventory.svc';
import consumableInventoryDomain from './consumableInventory.domain';
import consumableInventoryComponent from './consumableInventory.component';
import consumableInventoryQuery from './consumableInventoryQuery/consumableInventoryQuery';
import consumableInventoryList from './consumableInventoryList/consumableInventoryList';
import consumableInventoryFormView from './consumableInventoryFormView/consumableInventoryFormView';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let consumableInventory = angular.module('consumableInventory', [
    'ui.router',
    'ui.bootstrap',
    consumableInventoryQuery.name,
    consumableInventoryList.name,
    consumableInventoryFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.consumableinventory', {
                "abstract": true,
                "url":      '/consumableinventory',
                "template": '<consumableinventory></consumableinventory>'
            });
    })
    .directive('consumableinventory', consumableInventoryComponent)
    .factory('consumableInventoryDomain', consumableInventoryDomain.factory)
    .factory('consumableInventoryService', consumableInventoryService.factory);

export default consumableInventory;