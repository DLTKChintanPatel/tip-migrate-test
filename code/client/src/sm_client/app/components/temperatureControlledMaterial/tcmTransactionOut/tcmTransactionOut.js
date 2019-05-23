// LINT_TAG C8DBDD80214543102DD08FDBC4E295CB14E863D503103A16D867B13BCB64DCFA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tcmTransactionOutService from './tcmTransactionOut.svc';
import tcmTransactionOutDomain from './tcmTransactionOut.domain';
import tcmTransactionOutComponent from './tcmTransactionOut.component';
import workOrderFindForm from "../../common/workOrderFindForm/workOrderFindForm";
import inventoryItemNumberFindForm from './../../common/inventoryItemNumberFindForm/inventoryItemNumberFindForm';

let tcmTransactionOut = angular.module('tcmTransactionOut', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', workOrderFindForm.name, inventoryItemNumberFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tcmtransactionout', {
                url: '/tcmtransactionout',
                template: '<tcmtransactionout></tcmtransactionout>'
            });
    })
    .directive('tcmtransactionout', tcmTransactionOutComponent)
    .factory('tcmTransactionOutService', tcmTransactionOutService.factory)
    .factory('tcmTransactionOutDomain', tcmTransactionOutDomain.factory);

export default tcmTransactionOut;
