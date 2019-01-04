// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtInTransactionInToCustomerComponent from './gtInTransactionInToCustomer.component';
import gtInTransactionInToCustomerService from './gtInTransactionInToCustomer.svc';

let gtInTransactionInToCustomer = angular.module('gtInTransactionInToCustomer', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtintransaction.gtintransactionintocustomer', {
                url: '/gtintransactionintocustomer',
                template: '<gtintransactionintocustomer></gtintransactionintocustomer>'
            });
    })
.directive('gtintransactionintocustomer', gtInTransactionInToCustomerComponent)
.factory('gtInTransactionInToCustomerService', gtInTransactionInToCustomerService.factory);

export default gtInTransactionInToCustomer;