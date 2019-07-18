// LINT_TAG 96C63187019CE490818451A314541CD2DC31A56B9A9C7A3B51682B4C5E1A7F0D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tcmTransactionInService from './tcmTransactionIn.svc';
import tcmTransactionInDomain from './tcmTransactionIn.domain';
import tcmTransactionInComponent from './tcmTransactionIn.component';
import workOrderFindForm from "../../common/workOrderFindForm/workOrderFindForm";
import inventoryItemNumberFindForm from './../../common/inventoryItemNumberFindForm/inventoryItemNumberFindForm';
import assetNumberFindForm from './../../common/assetNumberFindForm/assetNumberFindForm';
import materialExpirationWarningMessagesModule from './../../common/materialExpirationWarningMessages/materialExpirationWarningMessages';

let tcmTransactionIn = angular.module('tcmTransactionIn', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', workOrderFindForm.name,
    inventoryItemNumberFindForm.name,
    assetNumberFindForm.name,
    materialExpirationWarningMessagesModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tcmtransactionin', {
                "url":      '/tcmtransactionin',
                "template": '<tcmtransactionin></tcmtransactionin>'
            });
    })
    .directive('tcmtransactionin', tcmTransactionInComponent)
    .factory('tcmTransactionInService', tcmTransactionInService.factory)
    .factory('tcmTransactionInDomain', tcmTransactionInDomain.factory);

export default tcmTransactionIn;
