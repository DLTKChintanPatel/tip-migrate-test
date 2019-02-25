// LINT_TAG 2919F86EB4CF0EAF03EB7C41C09654A010074C7DC2D6F108F7928B830CC3FB0B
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
import 'angular-ui-sortable';
let checkInTransaction = angular.module('gtcheckintransaction', [
        'ui.router',
        'ui.bootstrap',
        messageDialogBox.name,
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
