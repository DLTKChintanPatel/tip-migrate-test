// LINT_TAG 39087A6CDE2E9CEBB5BBC5ACC7E2233D56CC3C38C0A63E96B56FC714DD942161
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tcmTransactionInService from './tcmTransactionIn.svc';
import tcmTransactionInDomain from './tcmTransactionIn.domain';
import tcmTransactionInComponent from './tcmTransactionIn.component';
import workOrderFindForm from "../../common/workOrderFindForm/workOrderFindForm";
import inventoryItemNumberFindForm from './../../common/inventoryItemNumberFindForm/inventoryItemNumberFindForm';

let tcmTransactionIn = angular.module('tcmTransactionIn', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', workOrderFindForm.name,
    inventoryItemNumberFindForm.name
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
