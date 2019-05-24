// LINT_TAG 6C363A7D8E2A27A1F661B40950A18794640739180C2F46445AB5429D438F5A10
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import viewTransactionsListComponent from './viewTransactionsList.component';
import viewTransactionsListService from './viewTransactionsList.svc';
import conditionalFormatting from './../../../common/conditionFormat/conditionFormat';

let viewTransactionsList = angular.module('viewTransactionsList', [
	'ui.router','dx','ngSanitize','app.common', 'grid', conditionalFormatting.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.viewtransactions.viewtransactionslist', {
                url: '/viewtransactionslist',
                template: '<viewtransactionslist></viewtransactionslist>'
            });
    })
.directive('viewtransactionslist', viewTransactionsListComponent)
.factory('viewTransactionsListService', viewTransactionsListService.factory);

export default viewTransactionsList;
