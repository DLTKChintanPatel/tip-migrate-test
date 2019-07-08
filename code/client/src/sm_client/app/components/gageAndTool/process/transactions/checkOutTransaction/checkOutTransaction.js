// LINT_TAG 38AA2AEF2E9C25850F24BCA73C421FF0346031969DC2B8CA91165103343415B7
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
import outToTransfer from "./outToTransfer/outToTransfer";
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
    outToTransfer.name,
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
