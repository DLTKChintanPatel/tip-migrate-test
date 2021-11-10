// LINT_TAG 22DA741E8B5E6CBBDCA29953AF9731AA90AAB2A2F98EF9A3A8210C6548FD37F2
'use strict';

import 'angular-sanitize';
import 'angular-ui-router';
import angular from 'angular';
import consumableInventoryQueryService from './consumableInventoryQuery.svc';
import consumableInventoryQueryComponent from './consumableInventoryQuery.component';
import stockRoomLocationFindForm from '../../../../common/stockRoomLocFindForm/stockRoomLocFindForm';
import consumableItemFindForm from '../../../../common/consumableItemFindForm/consumableItemFindForm';

let consumableInventoryQuery = angular.module('consumableInventoryQuery', [
    'ui.router',
    'ui.bootstrap',
    consumableItemFindForm.name,
    stockRoomLocationFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.consumableinventory.consumableinventoryquery', {
                "url":      '/consumableinventoryquery',
                "template": '<consumableinventoryquery></consumableinventoryquery>'
            });
    })
    .directive('consumableinventoryquery', consumableInventoryQueryComponent)
    .factory('consumableInventoryQueryService', consumableInventoryQueryService.factory);

export default consumableInventoryQuery;