// LINT_TAG 4DD34ADA462CEAEAB0A03BD6E62089B5419CE6BF929B2C23CB4DF901220FE784
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterViewTransactionComponent from './gtMasterViewTransaction.component';
import gtMasterViewTransactionService from './gtMasterViewTransaction.svc';
import queryBuilder from "../../../common/queryBuilder/queryBuilder";

let gtMasterViewTransaction = angular.module('gtMasterViewTransaction', [
	'ui.router','dx','ngSanitize','app.common', 'grid', queryBuilder.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmasterviewtransaction', {
                url: '/gtmasterviewtransaction',
                template: '<gtmasterviewtransaction></gtmasterviewtransaction>'
            });
    })
.directive('gtmasterviewtransaction', gtMasterViewTransactionComponent)
.factory('gtMasterViewTransactionService', gtMasterViewTransactionService.factory);

export default gtMasterViewTransaction;