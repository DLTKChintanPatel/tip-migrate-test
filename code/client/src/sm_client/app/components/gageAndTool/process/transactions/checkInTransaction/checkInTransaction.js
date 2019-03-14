// LINT_TAG A560FAFD94A0E7925007CC4143471D9A7069ED3FA5FC85DB03CF68E8DCA369C0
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
import fromSupplier from "./fromSupplier/fromSupplier";
import byEmployee from "./byEmployee/byEmployee";
import transferIn from "./transferIn/transferIn";
import treeList from "../../../../treeList/treeList";
import 'angular-ui-sortable';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import assetNumberFindForm from '../../../../common/assetNumberFindForm/assetNumberFindForm';

let checkInTransaction = angular.module('gtcheckintransaction', [
        'ui.router',
        'ui.bootstrap',
        messageDialogBox.name,
        treeList.name,
        fromCustomer.name,
        fromSupplier.name,
        byEmployee.name,
        transferIn.name,
        loginIdFindForm.name,
        assetNumberFindForm.name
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
