// LINT_TAG 83EF434AEA23134B7FAD4E7B9A3808DD951E6FE321E08F5EC5C21B5C3FA429B7
'use strict';

import 'angular-sanitize';
import 'angular-ui-router';
import angular from 'angular';
import consumableInventoryListComponent from './consumableInventoryList.component';
import consumableInventoryListService from './consumableInventoryList.svc';

let consumableInventoryList = angular.module('consumableInventoryList', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.consumableinventory.consumableinventorylist', {
                "url":      '/consumableinventorylist',
                "template": '<consumableinventorylist></consumableinventorylist>'
            });
    })
    .directive('consumableinventorylist', consumableInventoryListComponent)
    .factory('consumableInventoryListService', consumableInventoryListService.factory);

export default consumableInventoryList;