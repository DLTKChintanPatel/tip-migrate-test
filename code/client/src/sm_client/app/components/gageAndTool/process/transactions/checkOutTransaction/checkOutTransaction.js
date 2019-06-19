// LINT_TAG C392650B00797730372CD642025FFB48A2F931D91A0EF126413821F2B154AD41
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import checkOutTransactionComponent from './checkOutTransaction.component';
import 'angular-sanitize';
import checkOutTransactionService from './checkOutTransaction.svc';
import checkOutTransactionDomain from './checkOutTransaction.domain';
import messageDialogBox from "../../../../messageDialogBox/messageDialogBox";
import outToCustomer from "./outToCustomer/outToCustomer";
import outToSupplier from "./outToSupplier/outToSupplier";
import outByEmployee from "./outByEmployee/outByEmployee";
// import transferIn from "./transferIn/transferIn";
import treeList from "../../../../treeList/treeList";
import 'angular-ui-sortable';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import assetNumberFindForm from '../../../../common/assetNumberFindForm/assetNumberFindForm';
import maintenanceDetails from '../../../common/maintenanceDetails/maintenanceDetails';

let checkOutTransaction = angular.module('gtcheckouttransaction', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
    treeList.name,
    outToCustomer.name,
    outToSupplier.name,
    outByEmployee.name,
    // transferIn.name,
    loginIdFindForm.name,
    assetNumberFindForm.name,
    maintenanceDetails.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtcheckouttransaction', {
                "abstract": false,
                "url":      '/gtcheckouttransaction',
                "template": '<gtcheckouttransaction></gtcheckouttransaction>'
            });
    })
    .directive('gtcheckouttransaction', checkOutTransactionComponent)
    .factory('checkOutTransactionDomain', checkOutTransactionDomain.factory)
    .factory('checkOutTransactionService', checkOutTransactionService.factory);
export default checkOutTransaction;
