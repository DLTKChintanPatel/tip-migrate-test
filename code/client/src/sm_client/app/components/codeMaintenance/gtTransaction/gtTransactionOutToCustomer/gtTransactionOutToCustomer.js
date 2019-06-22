// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtTransactionOutToCustomerComponent from './gtTransactionOutToCustomer.component';
import gtTransactionOutToCustomerService from './gtTransactionOutToCustomer.svc';

let gtTransactionOutToCustomer = angular.module('gtTransactionOutToCustomer', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gttransaction.gttransactionouttocustomer', {
                url: '/gttransactionouttocustomer',
                template: '<gttransactionouttocustomer></gttransactionouttocustomer>'
            });
    })
.directive('gttransactionouttocustomer', gtTransactionOutToCustomerComponent)
.factory('gtTransactionOutToCustomerService', gtTransactionOutToCustomerService.factory);

export default gtTransactionOutToCustomer;