// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtTransactionTransferOutComponent from './gtTransactionTransferOut.component';
import gtTransactionTransferOutService from './gtTransactionTransferOut.svc';

let gtTransactionTransferOut = angular.module('gtTransactionTransferOut', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gttransaction.gttransactiontransferout', {
                url: '/gttransactiontransferout',
                template: '<gttransactiontransferout></gttransactiontransferout>'
            });
    })
.directive('gttransactiontransferout', gtTransactionTransferOutComponent)
.factory('gtTransactionTransferOutService', gtTransactionTransferOutService.factory);

export default gtTransactionTransferOut;