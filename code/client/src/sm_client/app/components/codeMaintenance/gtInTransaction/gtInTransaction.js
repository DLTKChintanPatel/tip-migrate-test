// LINT_TAG 12E89B73F11B86D8092A80C93BEC4A4A42C98F94E52B82DC2FAC8C838790B3C8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import gtInTransactionComponent from './gtInTransaction.component';
import 'angular-sanitize';
import gtInTransactionService from './gtInTransaction.svc';
import gtInTransactionDomain from './gtInTransaction.domain';
 

import gtInTransactionInByEmployee from './gtInTransactionInByEmployee/gtInTransactionInByEmployee';
import gtInTransactionInFromSupplier from './gtInTransactionInFromSupplier/gtInTransactionInFromSupplier';
import gtInTransactionInToCustomer from './gtInTransactionInToCustomer/gtInTransactionInToCustomer';
import gtInTransactionTransferIn from './gtInTransactionTransferIn/gtInTransactionTransferIn';
 
import 'angular-ui-sortable';

let gtInTransaction = angular.module('app.gtintransaction', [
    'ui.router',
    'ui.bootstrap',

    gtInTransactionInByEmployee.name,
    gtInTransactionInFromSupplier.name,
    gtInTransactionInToCustomer.name,
    gtInTransactionTransferIn.name,
 
    
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.gtintransaction', {
                abstract: false,
                url: '/gtintransaction',
                params: {
                    accessType: null,
                },
                template: '<gtintransaction></gtintransaction>'
            });
    })
.directive('gtintransaction', gtInTransactionComponent)
.factory('gtintransactiondomain', gtInTransactionDomain.factory)
.factory('gtintransactionservice', gtInTransactionService.factory);
export default gtInTransaction;