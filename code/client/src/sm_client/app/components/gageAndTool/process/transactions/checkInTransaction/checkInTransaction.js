// LINT_TAG 7A695A1CC61AC7C305880217E315161A547FA01791451AC19696EB1835F5C2CA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import checkInTransactionComponent from './checkInTransaction.component';
import 'angular-sanitize';
import checkInTransactionService from './checkInTransaction.svc';
import checkInTransactionDomain from './checkInTransaction.domain';
import messageDialogBox from "../../../../messageDialogBox/messageDialogBox";
import fromCustomer from "./fromCustomer/fromCustomer";
import treeList from "../../../../treeList/treeList";
import 'angular-ui-sortable';
let checkInTransaction = angular.module('gtcheckintransaction', [
        'ui.router',
        'ui.bootstrap',
        messageDialogBox.name,
        treeList.name,
        fromCustomer.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtcheckintransaction', {
                abstract: false,
                url: '/gtcheckintransaction',
                template: '<gtcheckintransaction></gtcheckintransaction>'
            });
    })
    .directive('gtcheckintransaction', checkInTransactionComponent)
    .factory('checkInTransactionDomain', checkInTransactionDomain.factory)
    .factory('checkInTransactionService', checkInTransactionService.factory)
export default checkInTransaction;
