// LINT_TAG 12E89B73F11B86D8092A80C93BEC4A4A42C98F94E52B82DC2FAC8C838790B3C8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetTransactionComponent from './assetTransaction.component';
import 'angular-sanitize';
import assetTransactionService from './assetTransaction.svc';
import assetTransactionDomain from './assetTransaction.domain';
import assetTransactionGridView from './assetTransactionGridview/assetTransactionGridview';
import assetTransactionQuery from './assetTransactionQuery/assetTransactionQuery';
import assetTransactionFormView from './assetTransactionFormView/assetTransactionFormView';
import 'angular-ui-sortable';

let assetTransaction = angular.module('app.assettransaction', [
    'ui.router',
    'ui.bootstrap',
    assetTransactionGridView.name,
    assetTransactionQuery.name,
    assetTransactionFormView.name
    
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.assettransaction', {
                abstract: false,
                url: '/assettransaction',
                params: {
                    accessType: null,
                },
                template: '<assettransaction></assettransaction>'
            });
    })
.directive('assettransaction', assetTransactionComponent)
.factory('assettransactiondomain', assetTransactionDomain.factory)
.factory('assettransactionservice', assetTransactionService.factory);
export default assetTransaction;