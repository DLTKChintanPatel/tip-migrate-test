// LINT_TAG 531069C806D10BDA4917A6334B44C5997E2D4C54B818AEE2961D7DE64E8529CD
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
import maintenanceDetails from '../../../common/maintenanceDetails/maintenanceDetails';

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
        assetNumberFindForm.name,
        maintenanceDetails.name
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
