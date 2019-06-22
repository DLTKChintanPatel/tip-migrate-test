// LINT_TAG 12E89B73F11B86D8092A80C93BEC4A4A42C98F94E52B82DC2FAC8C838790B3C8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import gtTransactionComponent from './gtTransaction.component';
import 'angular-sanitize';
import gtTransactionService from './gtTransaction.svc';
import gtTransactionDomain from './gtTransaction.domain';
 

import gtTransactionOutByEmployee from './gtTransactionOutByEmployee/gtTransactionOutByEmployee';
import gtTransactionOutToCustomer from './gtTransactionOutToCustomer/gtTransactionOutToCustomer';
import gtTransactionOutToSupplier from './gtTransactionOutToSupplier/gtTransactionOutToSupplier';
import gtTransactionTransferOut from './gtTransactionTransferOut/gtTransactionTransferOut';
 
import 'angular-ui-sortable';

let gtTransaction = angular.module('app.gttransaction', [
    'ui.router',
    'ui.bootstrap',

    gtTransactionOutByEmployee.name,
    gtTransactionOutToCustomer.name,
    gtTransactionOutToSupplier.name,
    gtTransactionTransferOut.name,
 
    
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.gttransaction', {
                abstract: false,
                url: '/gttransaction',
                params: {
                    accessType: null,
                },
                template: '<gttransaction></gttransaction>'
            });
    })
.directive('gttransaction', gtTransactionComponent)
.factory('gttransactiondomain', gtTransactionDomain.factory)
.factory('gttransactionservice', gtTransactionService.factory);
export default gtTransaction;