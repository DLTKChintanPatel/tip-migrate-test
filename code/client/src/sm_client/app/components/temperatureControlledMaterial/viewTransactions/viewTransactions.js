// LINT_TAG 8B43D59309650928298E7D61D0A9303D7E4B27920A8785826E08215348E4F3F8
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
import messageDialogBox from './../../messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';

let viewTransactions = angular.module('app.viewtransactions', [
    'ui.router',
    'ui.bootstrap',
    viewTransactionsList.name,
    queryBuilder.name,
    tipqaUi.name, 
    messageDialogBox.name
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
