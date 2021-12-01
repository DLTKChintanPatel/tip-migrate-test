// LINT_TAG 2B4CD28B8D5E28CB25CC93723902C2E97E04DDDAF64E7104301B5DE0EF52CD61
'use strict';

import 'angular-ui';
import 'angular-sanitize';
import 'angular-ui-router';
import 'angular-ui-sortable';
import angular from 'angular';
import outTransactionComponent from './outTransaction.component';
import outTransactionService from './outTransaction.svc';
import locationFindForm from '../../../../../common/locationFindForm/locationFindForm';
import projectFindForm from '../../../../../common/projectFindForm/projectFindForm';
import contractFindForm from '../../../../../common/contractFindForm/contractFindForm';
import workOrderFindForm from '../../../../../common/workOrderFindForm/workOrderFindForm';

let outTransaction = angular.module('outTransaction', [
    'ui.router',
    'ui.bootstrap',
    locationFindForm.name,
    projectFindForm.name,
    contractFindForm.name,
    workOrderFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.consumabletransaction.outtransaction', {
                "abstract": false,
                "url":      '/outtransaction',
                "template": '<outtransaction></outtransaction>'
            });
    })
    .directive('outtransaction', outTransactionComponent)
    .factory('outTransactionService', outTransactionService.factory);

export default outTransaction;
