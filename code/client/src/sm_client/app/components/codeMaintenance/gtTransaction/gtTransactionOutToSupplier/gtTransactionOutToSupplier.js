// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtTransactionOutToSupplierComponent from './gtTransactionOutToSupplier.component';
import gtTransactionOutToSupplierService from './gtTransactionOutToSupplier.svc';

let gtTransactionOutToSupplier = angular.module('gtTransactionOutToSupplier', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gttransaction.gttransactionouttosupplier', {
                url: '/gttransactionouttosupplier',
                template: '<gttransactionouttosupplier></gttransactionouttosupplier>'
            });
    })
.directive('gttransactionouttosupplier', gtTransactionOutToSupplierComponent)
.factory('gtTransactionOutToSupplierService', gtTransactionOutToSupplierService.factory);

export default gtTransactionOutToSupplier;