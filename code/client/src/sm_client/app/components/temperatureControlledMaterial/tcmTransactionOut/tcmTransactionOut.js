// LINT_TAG 68631E5C9ABD3858882975CFDAD03C2DB80D3362F0CF559344EF445A1B486F4C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tcmTransactionOutService from './tcmTransactionOut.svc';
import tcmTransactionOutDomain from './tcmTransactionOut.domain';
import tcmTransactionOutComponent from './tcmTransactionOut.component';
import workOrderFindForm from "../../common/workOrderFindForm/workOrderFindForm";
import inventoryItemNumberFindForm from './../../common/inventoryItemNumberFindForm/inventoryItemNumberFindForm';
import transactionInAndOutWarningModule from './../../common/transactionInAndOutWarning/transactionInAndOutWarning';

let tcmTransactionOut = angular.module('tcmTransactionOut', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', workOrderFindForm.name, inventoryItemNumberFindForm.name,
    transactionInAndOutWarningModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tcmtransactionout', {
                "url":      '/tcmtransactionout',
                "template": '<tcmtransactionout></tcmtransactionout>'
            });
    })
    .directive('tcmtransactionout', tcmTransactionOutComponent)
    .factory('tcmTransactionOutService', tcmTransactionOutService.factory)
    .factory('tcmTransactionOutDomain', tcmTransactionOutDomain.factory);

export default tcmTransactionOut;
