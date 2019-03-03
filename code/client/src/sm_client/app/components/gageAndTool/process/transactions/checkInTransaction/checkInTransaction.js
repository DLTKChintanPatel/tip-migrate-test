// LINT_TAG 7F6C05DCB58F8C4CDDEC0D97CA2792C66CD478ED9CBCE585E11903538C848BF5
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
import treeList from "../../../../treeList/treeList";
import 'angular-ui-sortable';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';

let checkInTransaction = angular.module('gtcheckintransaction', [
        'ui.router',
        'ui.bootstrap',
        messageDialogBox.name,
        treeList.name,
        fromCustomer.name,
        fromSupplier.name,
        byEmployee.name,
        loginIdFindForm.name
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
