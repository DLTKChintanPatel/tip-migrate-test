// LINT_TAG 9DD68B090FC40C43A6FED1D2A0CAB0B8E41AAE6F6E3DD63FF429B3034FBDEE93
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import viewTransactionsListComponent from './viewTransactionsList.component';
import viewTransactionsListService from './viewTransactionsList.svc';
import conditionalFormatting from './../../../common/conditionFormat/conditionFormat';

let viewTransactionsList = angular.module('viewTransactionsList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', conditionalFormatting.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.viewtransactions.viewtransactionslist', {
                "url":      '/viewtransactionslist',
                "template": '<viewtransactionslist></viewtransactionslist>'
            });
    })
    .directive('viewtransactionslist', viewTransactionsListComponent)
    .factory('viewTransactionsListService', viewTransactionsListService.factory);

export default viewTransactionsList;
