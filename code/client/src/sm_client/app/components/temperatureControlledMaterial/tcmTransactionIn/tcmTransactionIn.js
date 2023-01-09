// LINT_TAG C68FA694EFB4B27ED08E0F21298F0FAD650DADA5A5751CC38F2DFE5F54CB867A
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
import transactionInAndOutWarningModule from './../../common/transactionInAndOutWarning/transactionInAndOutWarning';

let tcmTransactionIn = angular.module('tcmTransactionIn', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', workOrderFindForm.name,
    inventoryItemNumberFindForm.name,
    assetNumberFindForm.name,
    transactionInAndOutWarningModule.name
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
