// LINT_TAG 1FB0A74243522426AFDE487A9C8A8964501FC369CF0D26F7B01D14304E4F1B86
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
import messageDialogBox from "../../../../messageDialogBox/messageDialogBox";
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import consumableInventoryFindForm from '../../../../common/consumableInventoryFindForm/consumableInventoryFindForm';

let consumableTransaction = angular.module('consumableTransaction', [
    'ui.router',
    'ui.bootstrap',
    outTransaction.name,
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
