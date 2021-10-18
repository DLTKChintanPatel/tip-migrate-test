// LINT_TAG 4F40B305EA12549DE2B4BDCE877C0D3C3261FBF2E811A80A3371DCDB6CD6D18C
'use strict';

import 'angular-sanitize';
import 'angular-ui-router';
import angular from 'angular';
import viewConsumableTransactionsListComponent from './viewConsumableTransactionsList.component';
import viewConsumableTransactionsListService from './viewConsumableTransactionsList.svc';

let viewConsumableTransactionsList = angular.module('viewConsumableTransactionsList', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.viewconsumabletransactions.viewconsumabletransactionslist', {
                "url":      '/viewconsumabletransactionslist',
                "template": '<viewconsumabletransactionslist></viewconsumabletransactionslist>'
            });
    })
    .directive('viewconsumabletransactionslist', viewConsumableTransactionsListComponent)
    .factory('viewConsumableTransactionsListService', viewConsumableTransactionsListService.factory);

export default viewConsumableTransactionsList;