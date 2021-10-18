// LINT_TAG 226F229080B383830354C1BAC746D014341A77148E3FC9F4A941654FC6BBCAE5
'use strict';

import 'angular-sanitize';
import 'angular-ui-router';
import angular from 'angular';
import viewConsumableTransactionsQueryService from './viewConsumableTransactionsQuery.svc';
import viewConsumableTransactionsQueryComponent from './viewConsumableTransactionsQuery.component';
import consumableInventoryFindForm from '../../../../common/consumableInventoryFindForm/consumableInventoryFindForm';
import workOrderFindForm from '../../../../common/workOrderFindForm/workOrderFindForm';

let viewConsumableTransactionsQuery = angular.module('viewConsumableTransactionsQuery', [
    'ui.router',
    'ui.bootstrap',
    consumableInventoryFindForm.name,
    workOrderFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.viewconsumabletransactions.viewconsumabletransactionsquery', {
                "url":      '/viewconsumabletransactionsquery',
                "template": '<viewconsumabletransactionsquery></viewconsumabletransactionsquery>'
            });
    })
    .directive('viewconsumabletransactionsquery', viewConsumableTransactionsQueryComponent)
    .factory('viewConsumableTransactionsQueryService', viewConsumableTransactionsQueryService.factory);

export default viewConsumableTransactionsQuery;