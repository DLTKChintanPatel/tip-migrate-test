// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtInTransactionInFromSupplierComponent from './gtInTransactionInFromSupplier.component';
import gtInTransactionInFromSupplierService from './gtInTransactionInFromSupplier.svc';

let gtInTransactionInFromSupplier = angular.module('gtInTransactionInFromSupplier', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtintransaction.gtintransactioninfromsupplier', {
                url: '/gtintransactioninfromsupplier',
                template: '<gtintransactioninfromsupplier></gtintransactioninfromsupplier>'
            });
    })
.directive('gtintransactioninfromsupplier', gtInTransactionInFromSupplierComponent)
.factory('gtInTransactionInFromSupplierService', gtInTransactionInFromSupplierService.factory);

export default gtInTransactionInFromSupplier;