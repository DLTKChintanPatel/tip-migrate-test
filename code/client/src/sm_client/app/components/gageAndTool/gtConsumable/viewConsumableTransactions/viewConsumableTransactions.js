// LINT_TAG BBAB092DCDFFBAD8F483FCE45E524B18EE9601B6FC93E943B6CF590255E63E38
'use strict';

import 'angular-ui';
import 'angular-sanitize';
import 'angular-ui-router';
import 'angular-ui-sortable';
import angular from 'angular';
import viewConsumableTransactionsService from './viewConsumableTransactions.svc';
import viewConsumableTransactionsDomain from './viewConsumableTransactions.domain';
import viewConsumableTransactionsComponent from './viewConsumableTransactions.component';
import viewConsumableTransactionsQuery from './viewConsumableTransactionsQuery/viewConsumableTransactionsQuery';
import viewConsumableTransactionsList from './viewConsumableTransactionsList/viewConsumableTransactionsList';
import viewConsumableTransactionsFormView from './viewConsumableTransactionsFormView/viewConsumableTransactionsFormView';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let viewConsumableTransactions = angular.module('viewConsumableTransactions', [
    'ui.router',
    'ui.bootstrap',
    viewConsumableTransactionsQuery.name,
    viewConsumableTransactionsList.name,
    viewConsumableTransactionsFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.viewconsumabletransactions', {
                "abstract": true,
                "url":      '/viewconsumabletransactions',
                "template": '<viewconsumabletransactions></viewconsumabletransactions>'
            });
    })
    .directive('viewconsumabletransactions', viewConsumableTransactionsComponent)
    .factory('viewConsumableTransactionsDomain', viewConsumableTransactionsDomain.factory)
    .factory('viewConsumableTransactionsService', viewConsumableTransactionsService.factory);

export default viewConsumableTransactions;