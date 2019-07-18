// LINT_TAG 1816D2FD28D3370903F69F11336056F2270F4E07589510737DF6F2A792C9B8DD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tcmTransactionOutService from './tcmTransactionOut.svc';
import tcmTransactionOutDomain from './tcmTransactionOut.domain';
import tcmTransactionOutComponent from './tcmTransactionOut.component';
import workOrderFindForm from "../../common/workOrderFindForm/workOrderFindForm";
import inventoryItemNumberFindForm from './../../common/inventoryItemNumberFindForm/inventoryItemNumberFindForm';
import materialExpirationWarningMessagesModule from './../../common/materialExpirationWarningMessages/materialExpirationWarningMessages';

let tcmTransactionOut = angular.module('tcmTransactionOut', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', workOrderFindForm.name, inventoryItemNumberFindForm.name,
    materialExpirationWarningMessagesModule.name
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
