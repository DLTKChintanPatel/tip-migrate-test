// LINT_TAG 1046C4315D5A3BCD298253AAB7153F0483C8D56D0BFA2B30DA32D034D1E4876B
'use strict';

import 'angular-ui';
import 'angular-sanitize';
import 'angular-ui-router';
import 'angular-ui-sortable';
import angular from 'angular';
import consumableTransactionComponent from './consumableTransaction.component';
import consumableTransactionService from './consumableTransaction.svc';
import consumableTransactionDomain from './consumableTransaction.domain';
import outTransaction from './outTransaction/outTransaction';
import inTransaction from './inTransaction/inTransaction';
import messageDialogBox from "../../../../messageDialogBox/messageDialogBox";
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import consumableInventoryFindForm from '../../../../common/consumableInventoryFindForm/consumableInventoryFindForm';

let consumableTransaction = angular.module('consumableTransaction', [
    'ui.router',
    'ui.bootstrap',
    outTransaction.name,
    inTransaction.name,
    messageDialogBox.name,
    loginIdFindForm.name,
    consumableInventoryFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.consumabletransaction', {
                "abstract": false,
                "url":      '/consumabletransaction',
                "template": '<consumabletransaction></consumabletransaction>'
            });
    })
    .directive('consumabletransaction', consumableTransactionComponent)
    .factory('consumableTransactionDomain', consumableTransactionDomain.factory)
    .factory('consumableTransactionService', consumableTransactionService.factory);

export default consumableTransaction;
