// LINT_TAG 8E2D4CF904496033E273F93A088203051EE6587223DC4D526F881B75F03BBDBE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import checkOutTransactionComponent from './checkOutTransaction.component';
import 'angular-sanitize';
import checkOutTransactionService from './checkOutTransaction.svc';
import checkOutTransactionDomain from './checkOutTransaction.domain';
import messageDialogBox from "../../../../messageDialogBox/messageDialogBox";
// import fromCustomer from "./fromCustomer/fromCustomer";
// import fromSupplier from "./fromSupplier/fromSupplier";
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
    // fromCustomer.name,
    // fromSupplier.name,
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
