// LINT_TAG 53698011A909DF8F4600A31D0B1AF95DAFD3306186F906B31DAF23A321F09100
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetTransactionQueryComponent from './assetTransactionQuery.component';
import assetTransactionQueryService from './assetTransactionQuery.svc';

let assetTransactionQuery = angular.module('assetTransactionQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assettransaction.assettransactionquery', {
                url: '/assettransactionquery',
                template: '<assettransactionquery></assettransactionquery>'
            });
    })
.directive('assettransactionquery', assetTransactionQueryComponent)
.factory('assettransactionqueryService', assetTransactionQueryService.factory);

export default assetTransactionQuery;