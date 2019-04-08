// LINT_TAG D0AC555270FFB16FA7CC33E5289FB3FD6AF41C25E706B15BA75A61468C2679AA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import viewTransactionsComponent from './viewTransactions.component';
import 'angular-sanitize';
import viewTransactionsService from './viewTransactions.svc';
import viewTransactionsList from './viewTransactionsList/viewTransactionsList';
import viewTransactionsDomain from './viewTransactions.domain';

import 'angular-ui-sortable';

let viewTransactions = angular.module('app.viewtransactions', [
    'ui.router',
    'ui.bootstrap',
    viewTransactionsList.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.viewtransactions', {
                abstract: true,
                url: '/viewtransactions',
                // params: {
                //     accessType: null,
                // },
                template: '<viewtransactions></viewtransactions>'
            });
    })
.directive('viewtransactions', viewTransactionsComponent)
.factory('viewtransactionsdomain', viewTransactionsDomain.factory)
.factory('viewtransactionsservice', viewTransactionsService.factory)
export default viewTransactions;
