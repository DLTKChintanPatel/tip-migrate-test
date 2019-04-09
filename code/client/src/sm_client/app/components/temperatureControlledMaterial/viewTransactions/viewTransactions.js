// LINT_TAG CDB7FA3FA093B1B9C001912CACD64F73922BF1A5EF3E77C46D5AAF0AF097F34
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import viewTransactionsComponent from './viewTransactions.component';
import viewTransactionsService from './viewTransactions.svc';
import viewTransactionsList from './viewTransactionsList/viewTransactionsList';
import viewTransactionsDomain from './viewTransactions.domain';
import queryBuilder from './../../common/queryBuilder/queryBuilder';
import tipqaUi from './../../common/tipqaui/tipqaUi';

import 'angular-ui-sortable';

let viewTransactions = angular.module('app.viewtransactions', [
    'ui.router',
    'ui.bootstrap',
    viewTransactionsList.name,
    queryBuilder.name,
    tipqaUi.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.viewtransactions', {
                abstract: true,
                url: '/viewtransactions',
                template: '<viewtransactions></viewtransactions>'
            });
    })
.directive('viewtransactions', viewTransactionsComponent)
.factory('viewtransactionsdomain', viewTransactionsDomain.factory)
.factory('viewtransactionsservice', viewTransactionsService.factory)
export default viewTransactions;
