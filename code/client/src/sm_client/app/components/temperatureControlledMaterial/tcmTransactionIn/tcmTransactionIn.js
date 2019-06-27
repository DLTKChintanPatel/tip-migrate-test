// LINT_TAG E6851775A10D7E563E6283515A62F503453996ACC73FED545C59A4A29C1D3DDA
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

let tcmTransactionIn = angular.module('tcmTransactionIn', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', workOrderFindForm.name,
    inventoryItemNumberFindForm.name,
    assetNumberFindForm.name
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
